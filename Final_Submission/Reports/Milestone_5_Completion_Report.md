# Milestone 5 — Completion Report

**Project:** Four-Operation Calculator (`Milestone_5_Four_Operation_Calculator`)  
**Starter Used:** `task-fsd-04-beginner-20261028` (preserved untouched)  
**Status:** Locally Complete & Verified

## Requirements Summary
- Built two numeric inputs (`#a`, `#b`, `type="number" step="any"`).
- Implemented separate explicit functions: `add(a, b)`, `subtract(a, b)`, `multiply(a, b)`, and `divide(a, b)`.
- Dispatched operations via `switch` (zero `eval()` usage).
- Validated blank inputs, non-numeric inputs (`validity.badInput` & `Number.isFinite`), and division by zero with clear error messages.
- Verified 5 primary test examples (`24+6=30`, `24−6=18`, `12×5=60`, `45÷9=5`, `15÷0` error) plus blank and `"abc"` invalid checks.
- Verified mobile layout at `390×844` (**0 overflow**, **0 console errors**, **0 page errors**).

## Key Decision & Learning
Checking `input.validity.badInput` before reading `.value.trim()` lets the calculator accurately distinguish invalid characters from empty inputs on `<input type="number">`.

## Evidence Files
- Source: `../Milestone_5_Four_Operation_Calculator/index.html`, `style.css`, `app.js`
- Testing report: `../Milestone_5_Four_Operation_Calculator/TESTING-REPORT.md`
- Screenshots: `../Screenshots/Milestone_5/`
