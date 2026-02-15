from langchain_groq import ChatGroq
from dotenv import load_dotenv
import os
from states import *
from prompt import *
from tools import *
from langgraph.graph import StateGraph
from langgraph.constants import END
from langchain.agents import create_agent

load_dotenv()


llm = ChatGroq(groq_api_key = os.getenv("GROQ_API_KEY"), model_name = "openai/gpt-oss-120b")

def planner_agent(state:dict)-> dict:
    user_prompt = state["user_prompt"]
    plan = llm.with_structured_output(Plan).invoke(planner_prompt(user_prompt))
    return {"plan" : plan}

def architect_agent(state:dict)-> dict:
    plan: Plan = state["plan"]
    res = llm.with_structured_output(TaskPlan).invoke(architect_prompt(plan))
    if res is None:
        raise ValueError("Architect didi not return a valid response")
    
    res.plan = plan
    return {"task_plan":res}

def coder_agent(state:dict)-> dict:

    coder_state = state.get("coder_state")
    if coder_state is None:
        coder_state = CoderState(task_plan=state["task_plan"], current_step_idx=0)
    steps = coder_state.task_plan.implementation_steps
    if coder_state.current_step_idx >= len(steps):
        return {"coder_state": coder_state,"status":"DONE"}

    
    current_task = steps[coder_state.current_step_idx]

    existing_content = read_file.run(current_task.filepath)
    user_prompt = (
        f"Task: {current_task.task_description}\n"
        f"File: {current_task.filepath}\n"
        f"Existing content:\n{existing_content}\n"
        "Use write_file(path, content) to save your changes."
    )
    system_prompt = coder_system_prompt()
    

    coder_tools = [read_file,write_file,list_files,get_current_directory]
    react_agent = create_agent(llm,coder_tools)
    react_agent.invoke({"messages":[{"role":"system","content":system_prompt},
                        {"role":"user","content":user_prompt}]})

    coder_state.current_step_idx += 1
    return {"coder_state":coder_state}


graph = StateGraph(dict)
graph.add_node("planner", planner_agent)
graph.add_node("architect", architect_agent)
graph.add_node("coder", coder_agent)

graph.add_edge("planner","architect")
graph.add_edge("architect","coder")
graph.add_conditional_edges("coder", lambda s: "END" if s.get("status") == "DONE" else "coder",
{"END":END, "coder":"coder"})

graph.set_entry_point("planner")

agent = graph.compile()


if __name__ == "__main__":

    user_prompt = "create a simple calculator web application"
    result = agent.invoke({"user_prompt": user_prompt})
    print(result)