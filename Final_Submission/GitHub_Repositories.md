# GitHub Repository URLs

> **Status:** Local project structure prepared and ready for GitHub. No remote repository was created or pushed automatically because `gh` CLI is not installed and no remote URL was configured.

## Local Git Configuration Checked
- `git version`: `2.44.0.windows.1`
- `user.name`: `Abish`
- `user.email`: `abishek.k.officl@gmail.com`
- `credential.helper`: `manager`
- Existing `.git` in starter directory: None found.

## Recommended Organized Repository Setup
Instead of 4 fragmented repos, one organized repository (`edbytes-full-stack-internship`) cleanly holds:
- `Milestone_2_Responsive_Portfolio/`
- `Milestone_3_Task_List_App/`
- `Milestone_4_Three_Question_Quiz/`
- `Milestone_5_Four_Operation_Calculator/`
- `Final_Submission/`
- Untouched starter folders (`task-fsd-01` through `task-fsd-04`)

## Repository URL (Update After Pushing)
- **GitHub Repo URL:** `PENDING_MANUAL_PUSH`

## Exact Commands to Push to GitHub
1. Create a new empty repository on https://github.com/new (do **not** initialize with README/license).
   Suggested name: `edbytes-full-stack-internship`
2. In PowerShell inside `D:\EdBytes_Full_Stack_Internship`:
   ```powershell
   git init -b main
   git add .
   git commit -m "Complete EdBytes Milestones 2, 3, 4, and 5"
   git remote add origin https://github.com/<your-username>/edbytes-full-stack-internship.git
   git push -u origin main
   ```
3. Open the repository URL in an incognito browser window to confirm view-only access if public (or share screenshots + view-only Drive folder link if keeping private).
