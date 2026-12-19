# Required checks
- [x] Read the provided question array.
- [x] Show one question and its answer buttons.
- [x] Count each question only once and show correct/incorrect text.
- [x] Show the score out of three after the final answer.

Optional, not required for approval: A restart button, more questions and progress animation.

## Notes on Verification
- Preserved the exact supplied 3-question array from `task-fsd-03-beginner-20261028/app.js`.
- Verified multiple clicks on the same question only count once (buttons disabled + `answered` guard).
- Verified clicking Next before answering is blocked with a clear message.
- Tested both a full correct run (`3 / 3`) and a mixed-answer run (`2 / 3`).
- Screenshots captured for both runs plus question feedback state and mobile layout.
