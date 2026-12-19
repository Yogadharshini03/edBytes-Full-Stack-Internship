# Milestone 2: Responsive Portfolio Page

**Student:** Yogadharshini S  
**College:** VSB Engineering College  
**Department:** Computer Science and Engineering  
**Graduation Year:** 2028  
**EdBytes Starter Reference:** `task-fsd-01-beginner-20261028` (kept untouched)

## Overview
A clean, responsive two-section personal portfolio built with semantic HTML5 and CSS3 (no JavaScript required) based on the official EdBytes Milestone 2 starter pack.

## Requirements Completed
1. Replaced sample About text with an actual introduction for **Yogadharshini S** (VSB Engineering College, Computer Science and Engineering, 2028).
2. Added a project card for **LandTrace AI** explaining it as an AI + GIS-based land intelligence platform.
3. Built readable desktop and mobile layouts using CSS Grid (`repeat(auto-fit, minmax(min(100%, 240px), 1fr))`), `clamp()` fluid typography, and a mobile breakpoint at `600px`.
4. Tested across five viewport widths (`1440px`, `1280px`, `768px`, `390px`, and `320px`) with zero horizontal overflow and zero console errors.
5. Captured desktop (`1280×800`) and mobile (`390×844`) screenshots in `screenshots/`.

## Files
- `index.html` — Semantic two-section portfolio markup (`header`, `About`, `Project`, `footer`).
- `style.css` — Responsive styling with accessible `:focus-visible` outlines and color contrast.
- `app.js` — Kept intentionally minimal since Milestone 2 requires no JavaScript.
- `PASS-CHECKLIST.md` — Updated verification checklist.
- `screenshots/desktop-1280x800.png` — Desktop screenshot.
- `screenshots/mobile-390x844.png` — Mobile screenshot.

## What I Changed
- Replaced the starter placeholder title, header, and About paragraph with my personal academic details.
- Added the **LandTrace AI** featured project card with a concise explanation of its AI + GIS land intelligence purpose.
- Expanded the starter stylesheet with responsive spacing, CSS custom properties, metadata grid cards, navigation pills, and a narrow-screen media query while preserving accessibility defaults (`:focus-visible`, `box-sizing: border-box`, and readable base font sizing).

## One Thing I Learned
Using `minmax(min(100%, 240px), 1fr)` inside CSS Grid prevents cards from forcing horizontal overflow on narrow mobile screens (such as `320px`) without needing complex media-query overrides.

## How to Run Locally
Open `index.html` directly in any modern browser, or serve the folder locally with any static server.
