# SimpleCalculator

A lightweight, web‑based calculator that performs basic arithmetic operations. It provides an intuitive UI with both mouse and keyboard interaction, handling common edge cases such as division by zero, clear, and backspace.

---

## Features

- **Basic Operations**: Addition, subtraction, multiplication, division.
- **Keyboard Support**: Use number keys, `+`, `-`, `*`, `/`, `Enter` (or `=`) for calculation, `Esc` to clear, and `Backspace` to delete the last entry.
- **Edge‑Case Handling**:
  - Prevents division by zero and displays an error message.
  - Clear (`C`) resets the calculator state.
  - Backspace (`←`) removes the last digit or operator.
- **Responsive UI**: Simple, clean layout that works across modern browsers.
- **No Build Step**: Pure HTML, CSS, and JavaScript – just open `index.html`.

---

## Tech Stack

- **JavaScript** – Core logic and event handling.
- **HTML5** – Structure of the calculator UI.
- **CSS3** – Styling and responsive design.

---

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <repository‑url>
   cd <repository‑directory>
   ```
2. **Open the application**
   - Locate `index.html` in the project root.
   - Open it directly in any modern web browser (Chrome, Firefox, Edge, Safari).

> No additional dependencies, build tools, or package managers are required.

---

## Usage

### Mouse Interaction
- Click the numeric buttons (`0‑9`) to input numbers.
- Use the operator buttons (`+`, `-`, `×`, `÷`) to build an expression.
- Press `=` or the **Enter** button to evaluate the expression.
- `C` clears the current input and resets the calculator.
- `←` (Backspace) deletes the last entered character.

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0`‑`9` | Enter digits |
| `+` `-` `*` `/` | Add corresponding operator |
| `Enter` or `=` | Evaluate expression |
| `Esc` | Clear calculator |
| `Backspace` | Delete last entry |

### Edge‑Case Handling
- **Division by Zero**: The calculator detects attempts to divide by zero and displays `Error` instead of `Infinity` or crashing.
- **Clear (`C`)**: Resets both the display and any stored state.
- **Backspace (`←`)**: Removes the most recent digit/operator, allowing correction without clearing the whole expression.

---

## Development

### File Structure
```
├── index.html      # Main HTML page containing the calculator layout
├── styles.css      # CSS styles for visual presentation
└── script.js       # JavaScript logic handling input, calculations, and UI updates
```

### Extending the Calculator
To add more advanced functionality (e.g., scientific functions, trigonometry, memory operations):
1. **Update the UI** – Add new buttons to `index.html` and style them in `styles.css`.
2. **Extend Logic** – In `script.js`, create handler functions for the new operations and integrate them into the existing event listeners.
3. **Maintain Consistency** – Follow the current naming conventions (`handleNumber`, `handleOperator`, `calculateResult`, etc.) to keep the codebase cohesive.
4. **Test Edge Cases** – Ensure new operations correctly handle invalid input and display appropriate messages.

---

## License

[Insert license information here]
