# Required checks
- [x] Read two numeric inputs.
- [x] Implement add, subtract, multiply and divide with explicit functions.
- [x] Show a useful message for blank/non-numeric input and division by zero.
- [x] Test four operations and one invalid example.

Optional, not required for approval: A keypad, decimals formatting, backspace and keyboard shortcuts.

## Notes on Verification
- Separate explicit functions implemented: `add(a, b)`, `subtract(a, b)`, `multiply(a, b)`, and `divide(a, b)`.
- No `eval()` used anywhere; operation dispatch uses a `switch` statement.
- Blank inputs, non-numeric inputs (`badInput` / `!Number.isFinite`), and division by zero all return clear error messages.
- Tested all four operations plus blank, non-numeric, and divide-by-zero examples (7 total checks, including 5 documented test examples).
