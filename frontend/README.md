# TaskFlow — Frontend

A modern, responsive **Task Management** web application built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build step. It serves as the frontend layer of the *DevOps Zero to Hero* project.

---

## ✨ Features

- **Login page** — clean auth screen (UI only; any input continues to the dashboard).
- **Dashboard** with a full app shell:
  - **Sidebar** with navigation and a user chip (collapses to a slide-in drawer on mobile).
  - **Header** with title, search box, theme toggle, and an "Add Task" button.
  - **Task statistics cards** — Total, In Progress, Completed, and Overdue (auto-calculated).
  - **Task list** — toggle complete, delete, priority/status badges, and due dates.
  - **Add Task modal** — title, description, priority, status, and due date (UI only).
  - **Search box** — live filtering by title/description.
  - **Filter dropdown** — by status or high priority.
  - **Dark / Light mode toggle** — preference saved to `localStorage`.
  - **Footer** with links.
- **Responsive** — CSS Grid app shell + Flexbox components adapt from desktop to mobile.

---

## 📁 Folder Structure

```
frontend/
├── index.html      # Markup: login view + dashboard view + modal
├── style.css       # All styling; theming via CSS variables & [data-theme]
├── script.js       # App logic, split into small reusable functions
├── assets/         # Images, icons, and other static media (future use)
└── README.md       # This file
```

### File responsibilities

| File | Responsibility |
|------|----------------|
| **`index.html`** | Semantic structure for both the login and dashboard views and the Add Task modal. The two views are toggled by JS rather than separate pages. |
| **`style.css`** | Design tokens (colors, spacing, radius) defined as CSS custom properties. Light and dark themes switch via the `data-theme` attribute on `<html>`. Layout uses Grid for the shell and Flexbox for components. |
| **`script.js`** | Application logic organized by concern: state, DOM helpers, utilities, filtering, rendering, task actions, modal control, theme, auth switching, and event wiring. State lives in memory (demo only). |
| **`assets/`** | Placeholder for logos, icons, and images referenced by the UI later. |

---

## 🧠 Code Organization (`script.js`)

The JavaScript is intentionally broken into focused, reusable functions:

1. **State** — a single `state` object is the source of truth.
2. **DOM helpers** — `$` / `$$` query shorthands.
3. **Utilities** — `isOverdue`, `statusLabel`.
4. **Filtering** — `getVisibleTasks` derives what to show.
5. **Rendering** — `renderStats`, `renderTasks`, `render`.
6. **Task actions** — `addTask`, `toggleTask`, `deleteTask`.
7. **Modal / Theme / Auth / Sidebar** — small controllers.
8. **`bindEvents`** — all listeners in one place (event delegation for the task list).
9. **`init`** — entry point on `DOMContentLoaded`.

---

## 🚀 Running Locally

No build tools required — it's a static site. Open it directly:

```bash
# Option 1: open the file
open index.html

# Option 2: serve it (recommended, avoids file:// quirks)
python3 -m http.server 8080
# then visit http://localhost:8080
```

---

## ⚠️ Notes & Next Steps

- This is a **UI scaffold**: tasks are stored in memory and reset on refresh. The Add Task modal and login are wired for interaction but do not persist or authenticate.
- **Future integration:** connect to the project's `backend/` API for real CRUD and auth, then containerize via `docker/` and deploy through `kubernetes/`.
- Suggested enhancements: `localStorage` persistence for tasks, drag-and-drop reordering, and task editing.

---

## 🎨 Tech & Conventions

- **No frameworks** (no React, no Bootstrap) — vanilla only.
- **Modern CSS** — custom properties, Grid, Flexbox, `clamp()`-free but fluid via `auto-fit`/`minmax`.
- **Accessibility touches** — `aria-label`s, dialog roles, keyboard `Escape` to close.
- **Professional palette** — blue primary with neutral surfaces in both themes.
