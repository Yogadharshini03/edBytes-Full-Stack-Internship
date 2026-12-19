# Milestone 3 — Testing Report

All tests used dummy data in a headless Google Chrome browser against a local HTTP server (`127.0.0.1`).

| Test Case | Input / Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| Initial empty list | Load fresh page | List empty, empty-state message visible, badge `0 tasks` | Empty state visible, `0 tasks` | PASS |
| Blank / whitespace rejection | Submit `'     '` | Rejected, list stays empty, error message shown, nothing saved | Rejected with `"Please enter a task before adding. Blank tasks are not allowed."`, `localStorage` remained `null` | PASS |
| Add valid tasks | Add 3 dummy tasks (including `<b>M3</b>`) | 3 items shown, literal text rendered (no `<b>` tag injected), input cleared, saved to `localStorage` | 3 items rendered safely, `hasInjectedBoldTag: false`, input cleared, saved under `practice-tasks` | PASS |
| Delete individual task | Click Delete on item #2 | Only item #2 removed, 2 tasks remain, `localStorage` updated | 2 items remain (`#1` and `#3`), status `"Task deleted."`, `localStorage` updated | PASS |
| Refresh persistence | Full browser reload (`Page.reload`) | Saved 2 tasks return identically | Same 2 tasks returned, badge `2 tasks`, empty state hidden | PASS |
| Mobile responsiveness | Resize to `390×844` | Zero horizontal overflow, readable layout | `scrollWidth: 390`, `clientWidth: 390`, `hasOverflow: false` | PASS |
| Empty state after deletions | Delete all remaining tasks | Empty-state message reappears, `localStorage` is `[]` | Empty state visible, `stored: []` | PASS |
| Console & runtime errors | Entire run | 0 errors | `Console errors: []`, `Page errors: []` | PASS |

## Evidence Screenshots
- `screenshots/01-empty-and-blank-validation.png`
- `screenshots/02-tasks-added.png`
- `screenshots/03-after-delete-and-refresh.png`
- `screenshots/04-mobile-390x844.png`
