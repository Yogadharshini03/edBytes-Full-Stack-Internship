# Milestone 4 — Completion Report

**Project:** Three-Question Quiz (`Milestone_4_Three_Question_Quiz`)  
**Starter Used:** `task-fsd-03-beginner-20261028` (preserved untouched)  
**Status:** Locally Complete & Verified

## Requirements Summary
- Preserved and read the exact supplied 3-question array.
- Displayed one question at a time with answer buttons rendered using `textContent`.
- Prevented multiple answers from counting per question using an `answered` flag and disabling buttons after selection.
- Blocked `Next` when no answer has been selected.
- Showed clear correct / incorrect feedback text (revealing the right answer on incorrect attempts).
- Calculated and displayed final score out of three after the last question.
- Verified **All-Correct Run (`3 / 3`)** and **Mixed-Answer Run (`2 / 3`)**, plus mobile layout at `390×844` (**0 overflow**, **0 console errors**, **0 page errors**).

## Key Decision & Learning
Combining state validation (`if (answered) return;`) with disabling all choice buttons guarantees reliable single-attempt scoring both in the UI and in JavaScript logic.

## Evidence Files
- Source: `../Milestone_4_Three_Question_Quiz/index.html`, `style.css`, `app.js`
- Testing report: `../Milestone_4_Three_Question_Quiz/TESTING-REPORT.md`
- Screenshots: `../Screenshots/Milestone_4/` (includes `02-all-correct-result-3of3.png` and `04-mixed-answer-result-2of3.png`)
