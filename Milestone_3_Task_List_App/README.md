# Milestone 3: Task List Application

**Student:** Abishek K  
**College:** VSB Engineering College  
**Department:** Artificial Intelligence and Data Science  
**Graduation Year:** 2028  
**EdBytes Starter Reference:** `task-fsd-02-beginner-20261028` (kept untouched)

## Overview
A clean, responsive task list web app built with HTML, CSS, and vanilla JavaScript. Tasks are validated before adding, safely rendered using `textContent`, individually deletable, and persisted in `localStorage` using the starter pack's `practice-tasks` key.

## Requirements Completed
1. Adding tasks via form submit / Add button.
2. Rejecting blank or whitespace-only tasks with a clear error message.
3. Individual Delete button for each task item.
4. Supplied `save()` and `load()` helpers using `localStorage` (`practice-tasks`).
5. Persistence verified across a full browser page refresh.
6. Empty task list state handled cleanly with a helpful placeholder message.
7. Safe DOM rendering via `textContent` (no `innerHTML`).

## Files
- `index.html` — Semantic task list markup.
- `style.css` — Responsive styling for desktop and mobile widths.
- `app.js` — Task logic with `load()`, `save()`, `render()`, validation, and delete handlers.
- `PASS-CHECKLIST.md` — Updated verification checklist.
- `TESTING-REPORT.md` — Short test report with dummy data results.
- `screenshots/` — Evidence screenshots for empty/validation, added tasks, delete + refresh persistence, and mobile view.

## What I Changed
- Completed the form submit handler to trim input, reject blank/whitespace values, push valid tasks, call `save()` and `render()`, clear the input, and show status feedback.
- Connected each Delete button to remove the task at its index, call `save()`, and re-render.
- Added a clear task count badge, empty-state message, and responsive mobile layout (`<= 480px`).

## One Thing I Learned
Using `textContent` instead of `innerHTML` ensures user-entered text like `<b>M3</b>` displays safely as literal characters rather than being parsed as HTML.

## How to Run Locally
Open `index.html` in a modern browser or serve the folder over a local static HTTP server (recommended so `localStorage` works consistently across refreshes).
