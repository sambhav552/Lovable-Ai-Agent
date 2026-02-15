// Calculator core logic
// Declare constants for DOM elements
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons-grid button');

// State variables
let currentExpression = '';
let shouldResetDisplay = false; // Flag indicating the display should be cleared before next input

/**
 * Update the calculator display.
 * Handles leading zeros and ensures the display always shows a valid value.
 * @param {string} value - The string to show on the display.
 */
function updateDisplay(value) {
  // Prevent multiple leading zeros (e.g., "00") unless the value is a decimal point
  if (value.length > 1 && value[0] === '0' && value[1] !== '.') {
    // Strip leading zeros
    value = value.replace(/^0+(?!\.)/, '');
    if (value === '') value = '0';
  }
  display.textContent = value;
}

/**
 * Append a digit (or decimal point) to the current expression.
 * Resets the expression if a result was just shown.
 * @param {string} digit
 */
function appendDigit(digit) {
  if (shouldResetDisplay) {
    clearAll();
    shouldResetDisplay = false;
  }
  // Avoid multiple leading zeros when starting a new number
  if (currentExpression === '' && digit === '0') {
    currentExpression = '0';
    updateDisplay(currentExpression);
    return;
  }
  // Append digit to the expression
  currentExpression += digit;
  updateDisplay(currentExpression);
}

/**
 * Set an operator (+, -, *, /) in the expression.
 * Prevents consecutive operators and ensures proper spacing.
 * @param {string} operator
 */
function setOperator(operator) {
  if (currentExpression === '' && operator !== '-') {
    // Do not allow an operator as the first character except minus for negative numbers
    return;
  }
  const lastChar = currentExpression.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    // Replace the last operator with the new one
    currentExpression = currentExpression.slice(0, -1) + operator;
  } else {
    currentExpression += operator;
  }
  updateDisplay(currentExpression);
  shouldResetDisplay = false;
}

/**
 * Evaluate the current expression safely.
 * Handles division by zero and malformed expressions.
 */
function calculateResult() {
  // Do not evaluate if expression ends with an operator
  const trimmedExpr = currentExpression.trim();
  const lastChar = trimmedExpr.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    updateDisplay('Error');
    shouldResetDisplay = true;
    return;
  }
  // Simple division‑by‑zero check (covers "/0" and "/0.0..." patterns)
  if (/\/\s*0(?!\d)/.test(currentExpression)) {
    updateDisplay('Error');
    shouldResetDisplay = true;
    return;
  }
  const result = evaluateExpression(currentExpression);
  updateDisplay(String(result));
  currentExpression = String(result);
  shouldResetDisplay = true;
}

/**
 * Clear the entire expression and reset the display.
 */
function clearAll() {
  currentExpression = '';
  updateDisplay('0');
  shouldResetDisplay = false;
}

/**
 * Remove the last character from the expression.
 */
function backspace() {
  if (shouldResetDisplay) {
    clearAll();
    return;
  }
  currentExpression = currentExpression.slice(0, -1);
  if (currentExpression === '') {
    updateDisplay('0');
  } else {
    updateDisplay(currentExpression);
  }
}

/**
 * Map keyboard events to calculator actions.
 * @param {KeyboardEvent} event
 */
function handleKeyboard(event) {
  const { key } = event;
  if (/[0-9]/.test(key)) {
    appendDigit(key);
  } else if (key === '.') {
    appendDigit('.');
  } else if (['+', '-', '*', '/'].includes(key)) {
    setOperator(key);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculateResult();
  } else if (key === 'Backspace') {
    backspace();
  } else if (key === 'Escape') {
    clearAll();
  }
}

/**
 * Evaluate a mathematical expression string.
 * Replaces visual operators if present and uses the Function constructor for evaluation.
 * @param {string} expr
 * @returns {string|number}
 */
function evaluateExpression(expr) {
  // Replace any visual multiplication/division symbols with JavaScript operators
  const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/');
  try {
    // Using Function constructor to evaluate the expression safely (no external variables)
    // eslint-disable-next-line no-new-func
    const fn = new Function('return ' + sanitized);
    const result = fn();
    // Handle NaN or infinite results
    if (Number.isNaN(result) || !Number.isFinite(result)) {
      return 'Error';
    }
    return result;
  } catch (e) {
    return 'Error';
  }
}

// Attach click listeners to all calculator buttons
buttons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;
    switch (action) {
      case 'digit':
        appendDigit(value);
        break;
      case 'operator':
        setOperator(value);
        break;
      case 'equals':
        calculateResult();
        break;
      case 'clear':
        clearAll();
        break;
      case 'backspace':
        backspace();
        break;
      default:
        // No operation for placeholders or unknown actions
        break;
    }
  });
});

// Keyboard support
window.addEventListener('keydown', handleKeyboard);

// Note: Functions are intentionally not exported to keep this script compatible with non‑module usage.
