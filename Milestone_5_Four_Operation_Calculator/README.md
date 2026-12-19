# Milestone 5: Four-Operation Calculator

**Student:** Abishek K  
**College:** VSB Engineering College  
**Department:** Artificial Intelligence and Data Science  
**Graduation Year:** 2028  
**EdBytes Starter Reference:** `task-fsd-04-beginner-20261028` (kept untouched)

## Overview
A clean, responsive four-operation calculator built with HTML, CSS, and vanilla JavaScript. It provides two numeric inputs, separate explicit functions for addition, subtraction, multiplication, and division, clear validation errors, and zero use of `eval()`.

## Requirements Completed
1. Two numeric inputs (`#a` and `#b`, `type="number" step="any"`).
2. Separate explicit functions: `add(a, b)`, `subtract(a, b)`, `multiply(a, b)`, and `divide(a, b)`.
3. Blank input validation with clear user messages.
4. Non-numeric input validation (`validity.badInput` and `Number.isFinite`).
5. Division-by-zero guard with a clear error message.
6. Operation dispatch using a `switch` statement (never `eval`).
7. Tested all four operations plus invalid inputs, with five documented test examples in `TESTING-REPORT.md`.

## Five Test Examples
1. **Addition:** `24 + 6 = 30`
2. **Subtraction:** `24 − 6 = 18`
3. **Multiplication:** `12 × 5 = 60`
4. **Division:** `45 ÷ 9 = 5`
5. **Division by zero (invalid):** `15 ÷ 0` → `Cannot divide by zero. Please enter a non-zero second number.`

*(Additional validation tests verified: blank input and non-numeric `"abc"`.)*

## Files
- `index.html` — Calculator markup.
- `style.css` — Responsive styling with clear success and error states.
- `app.js` — Explicit arithmetic functions, input validation, `switch` dispatch, and safe output rendering.
- `PASS-CHECKLIST.md` — Updated verification checklist.
- `TESTING-REPORT.md` — Full testing report with five examples and extra invalid checks.
- `screenshots/` — Evidence screenshots for operations, error handling, and mobile layout.

## What I Changed
- Added separate `add`, `subtract`, `multiply`, and `divide` functions.
- Built `parseInput()` to check `validity.badInput`, empty/whitespace strings, and `Number.isFinite()`.
- Implemented `switch` dispatch with explicit division-by-zero protection and accessible `role="status"` feedback.

## One Thing I Learned
On `<input type="number">`, invalid text clears `.value` to `""` while setting `input.validity.badInput = true`. Checking `badInput` first lets us distinguish invalid characters from blank input cleanly.

## How to Run Locally
Open `index.html` in any modern browser or serve locally over HTTP.
