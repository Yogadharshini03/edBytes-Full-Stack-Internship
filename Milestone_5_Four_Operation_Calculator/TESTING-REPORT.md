# Milestone 5 — Testing Report

All tests were executed in headless Google Chrome against a local HTTP server (`127.0.0.1`).

## Five Primary Test Examples

| # | Operation | First Input | Second Input | Expected Output | Actual Output | Status |
|---|---|---|---|---|---|---|
| 1 | Addition (`+`) | `24` | `6` | `24 + 6 = 30` | `24 + 6 = 30` | PASS |
| 2 | Subtraction (`-`) | `24` | `6` | `24 − 6 = 18` | `24 − 6 = 18` | PASS |
| 3 | Multiplication (`*`) | `12` | `5` | `12 × 5 = 60` | `12 × 5 = 60` | PASS |
| 4 | Division (`/`) | `45` | `9` | `45 ÷ 9 = 5` | `45 ÷ 9 = 5` | PASS |
| 5 | Division by zero (`/`) | `15` | `0` | Error message | `Cannot divide by zero. Please enter a non-zero second number.` | PASS |

## Additional Validation & Quality Checks

| Test Case | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| Blank first input | `""`, `10`, `+` | Clear blank-input error | `Please enter the first number. Blank inputs are not allowed.` | PASS |
| Non-numeric input | `"abc"`, `5`, `+` (text override check) | Clear non-numeric error | `First number must be a valid finite number.` | PASS |
| Explicit functions | Inspect global scope | `add`, `subtract`, `multiply`, `divide` all functions | All 4 confirmed `typeof === 'function'`; no `eval()` used | PASS |
| Mobile responsiveness | Resize to `390×844` | Zero horizontal overflow | `scrollWidth: 390`, `clientWidth: 390`, `hasOverflow: false` | PASS |
| Console & runtime errors | Entire run | 0 errors | `Console errors: []`, `Page errors: []` | PASS |

## Evidence Screenshots
- `screenshots/01-addition-result.png`
- `screenshots/02-multiplication-result.png`
- `screenshots/03-division-by-zero-error.png`
- `screenshots/04-blank-input-error.png`
- `screenshots/05-mobile-390x844.png`
