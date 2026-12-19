# Required checks
- [x] Connect the Add button or form to add nonblank text.
- [x] Add a Delete action for each task.
- [x] Use the supplied save/load helper after changes.
- [x] Refresh and show that saved tasks return.

Optional, not required for approval: Completion toggles, categories and richer error recovery.

## Notes on Verification
- Verified adding valid tasks updates the list and `localStorage` (`practice-tasks`).
- Verified blank and whitespace-only submissions are rejected with a clear error message.
- Verified individual Delete buttons remove only the selected task and persist the update.
- Verified empty list displays a clear empty-state message.
- Verified saved tasks return after a full page reload.
- Verified safe text rendering (`textContent` prevents HTML injection).
