# Milestone 4 — Testing Report

All tests were executed in headless Google Chrome against a local HTTP server (`127.0.0.1`).

| Test Case | Actions | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| Next before answering | Click `Next` on Q1 without selecting an answer | Stay on Q1, show warning message | Stayed on Q1, showed `"Please choose an answer before continuing."` | PASS |
| Single-answer guard | Click Q1 correct choice (`h1`), click it again, then click wrong choice (`p`) | Buttons disabled, score counted only once, `"Correct!"` shown | `allDisabled: true`, feedback `"Correct!"`, final score remained `3 / 3` | PASS |
| Run 1: All correct | Q1: `h1`, Q2: `CSS`, Q3: `7` | Final score `3 / 3` | `"Final Score: 3 / 3"` — `"All three questions answered correctly."` | PASS |
| Run 2: Mixed answers | Q1: `p` (wrong), Q2: `CSS` (correct), Q3: `7` (correct) | Incorrect feedback on Q1 showing `"h1"`, final score `2 / 3` | Q1 showed `Incorrect. The correct answer is "h1".`, final showed `"Final Score: 2 / 3"` | PASS |
| Mobile responsiveness | Resize to `390×844` | Zero horizontal overflow | `scrollWidth: 390`, `clientWidth: 390`, `hasOverflow: false` | PASS |
| Console & runtime errors | Entire run | 0 errors | `Console errors: []`, `Page errors: []` | PASS |

## Evidence Screenshots
- `screenshots/01-correct-feedback.png`
- `screenshots/02-all-correct-result-3of3.png`
- `screenshots/03-incorrect-feedback.png`
- `screenshots/04-mixed-answer-result-2of3.png`
- `screenshots/05-mobile-390x844.png`
