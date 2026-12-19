# Short Submission Notes for EdBytes

Copy and paste the matching note when submitting each milestone on EdBytes. Remember to attach the screenshots (or paste your verified live / view-only source link once uploaded).

---

## Milestone 2 — Responsive Portfolio
> Completed Milestone 2 using the `task-fsd-01-beginner-20261028` starter (original copy preserved untouched). Replaced the sample About text with my own introduction (Yogadharshini S, Computer Science and Engineering, VSB Engineering College, Class of 2028) and added a project card for **LandTrace AI**, an AI + GIS-based land intelligence platform. Tested responsiveness across `1440px`, `1280px`, `768px`, `390px`, and `320px` with zero horizontal overflow and zero console errors. Attached desktop and mobile screenshots. **What I learned:** `minmax(min(100%, 240px), 1fr)` in CSS Grid prevents cards from overflowing narrow mobile screens.

---

## Milestone 3 — Task List Application
> Completed Milestone 3 using the `task-fsd-02-beginner-20261028` starter (original copy preserved untouched). Implemented adding non-blank tasks, rejecting blank/whitespace-only inputs with a clear error message, individual Delete buttons, empty-state handling, and `localStorage` persistence (`practice-tasks`) via `save()`/`load()` helpers. Verified adding, deleting, blank rejection, `textContent` safety, and full-page refresh persistence with dummy tasks. **What I learned:** Using `textContent` instead of `innerHTML` displays user input safely as plain text.

---

## Milestone 4 — Three-Question Quiz
> Completed Milestone 4 using the `task-fsd-03-beginner-20261028` starter (original copy preserved untouched). Preserved the exact 3-question array, displayed one question at a time with answer buttons, blocked advancing without an answer, prevented multiple scoring per question (`answered` guard + disabling buttons), displayed correct/incorrect feedback, and showed the final score out of 3. Tested both an all-correct run (`3 / 3`) and a mixed-answer run (`2 / 3`) with screenshots attached. **What I learned:** Pairing a state flag with disabling choice buttons prevents duplicate scoring reliably.

---

## Milestone 5 — Four-Operation Calculator
> Completed Milestone 5 using the `task-fsd-04-beginner-20261028` starter (original copy preserved untouched). Implemented two numeric inputs and separate explicit `add`, `subtract`, `multiply`, and `divide` functions with a `switch` statement (no `eval`). Added validation for blank inputs, non-numeric inputs (`badInput` / `Number.isFinite`), and division by zero. Tested 5 primary examples (`24+6=30`, `24−6=18`, `12×5=60`, `45÷9=5`, `15÷0` error) plus blank and `"abc"` invalid checks. **What I learned:** Checking `input.validity.badInput` distinguishes invalid characters from blank inputs on `<input type="number">`.
