# Milestone 4: Three-Question Quiz

**Student:** Abishek K  
**College:** VSB Engineering College  
**Department:** Artificial Intelligence and Data Science  
**Graduation Year:** 2028  
**EdBytes Starter Reference:** `task-fsd-03-beginner-20261028` (kept untouched)

## Overview
A clean, responsive three-question quiz built with HTML, CSS, and vanilla JavaScript. It reads the exact supplied question array, displays one question at a time, prevents duplicate scoring per question, gives immediate correct/incorrect feedback, and shows the final score out of 3.

## Requirements Completed
1. Reads the provided 3-question array verbatim.
2. Displays one question at a time with answer buttons rendered via `textContent`.
3. Prevents multiple answers from counting for the same question (`answered` guard + disabling buttons).
4. Displays clear correct/incorrect feedback for each question.
5. Requires an answer before advancing when clicking `Next`.
6. Calculates and displays the final score out of 3 after the last question.
7. Verified with both a completely correct run (`3 / 3`) and a mixed-answer run (`2 / 3`).

## Files
- `index.html` — Quiz markup with progress badge, question region, feedback region, and final score area.
- `style.css` — Responsive, accessible styling with distinct correct/incorrect button states.
- `app.js` — Quiz state logic, single-answer guard, feedback, and final score calculation.
- `PASS-CHECKLIST.md` — Updated verification checklist.
- `TESTING-REPORT.md` — Test report covering both runs and edge cases.
- `screenshots/` — Evidence screenshots for correct/incorrect feedback, 3/3 run, 2/3 run, and mobile layout.

## What I Changed
- Built `render()` to show the current question, progress (`Question X of 3`), and clickable choice buttons using `textContent`.
- Implemented `handleChoice()` with an `answered` boolean guard and button disabling so each question can only be scored once.
- Connected the `Next` button to require an answer before advancing, switch its label to `Show Score` on the final question, and display the final score panel.

## One Thing I Learned
Pairing a state variable (`answered = true`) with disabling the UI buttons prevents both accidental double-clicks and logic-level duplicate scoring.

## How to Run Locally
Open `index.html` directly in any modern browser or serve locally over HTTP.
