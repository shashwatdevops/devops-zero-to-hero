# CLAUDE.md

<!--
  This file is auto-loaded into Claude Code's context at the start of every
  session in this repo. Treat it as configuration for how Claude should think
  and act here — not as human documentation (that's what README.md is for).
  Keep it short, specific, and TRUE. A stale line here is worse than a missing
  one, because Claude will trust it. Update this file whenever reality changes.

  The HTML comments before each section explain WHY the section exists — they
  are here for the learner. You can safely delete them later to slim the file.
-->

<!--
  WHY: Orients Claude on what this project is and, crucially, what STAGE it's
  at. This is a learning project, mostly scaffolding — that changes how bold
  vs. cautious Claude should be.
-->
## Project Overview

**DevOps Zero to Hero** is a hands-on *learning* project that builds a full-stack
app and takes it through every layer of a modern DevOps workflow: application
code → containerization → CI/CD → infrastructure-as-code → orchestration →
monitoring. Each top-level folder represents one layer.

The application is **TaskFlow**, a task-management dashboard.

**Current status (the important part):**
- ✅ `frontend/` — a working, framework-free UI (login + dashboard). No build step.
- ✅ Dockerfile + `nginx.conf` + `.dockerignore` for the frontend.
- ✅ Git repo with Conventional Commits.
- ⬜ `backend/` — not started (placeholder).
- ⬜ `kubernetes/`, `terraform/`, `jenkins/`, `github-actions/`, `monitoring/` — all empty placeholders (`.gitkeep` only).

> Because most folders are empty scaffolding, this is an early-stage learning
> repo. Favor teaching-quality, well-commented, conventional solutions over
> clever ones. When adding a new layer, follow the folder's stated purpose.

<!--
  WHY: Tells Claude how the pieces fit together so it places new work in the
  right layer instead of inventing a parallel structure. Mirrors README.md.
-->
## Current Architecture

The intended end-to-end architecture (from `README.md`):

```
Developers → CI/CD (Jenkins / GitHub Actions) → Container Registry
   → Kubernetes (Frontend → Backend → Database) → End Users
   Terraform provisions the infra;  Prometheus + Grafana observe it.
```

**What actually exists today** is only the leftmost box: the **frontend**,
containerized with Nginx. Everything downstream (registry, K8s, Terraform,
CI/CD, monitoring) is planned but not yet implemented.

<!--
  WHY: Lets Claude jump straight to the right file/folder. We describe PURPOSE,
  not a full file tree (that goes stale and wastes context). Empty folders are
  explicitly marked so Claude knows what's real.
-->
## Folder Structure

| Folder | Purpose | Status |
|--------|---------|--------|
| `frontend/` | Vanilla HTML/CSS/JS TaskFlow UI + its Dockerfile/nginx.conf | **Implemented** |
| `backend/` | Server-side API (business logic, endpoints, DB access) | Placeholder |
| `docker/` | Shared Dockerfiles / `docker-compose` for multi-service local dev | Placeholder |
| `kubernetes/` | K8s manifests (Deployments, Services, Ingress, ConfigMaps…) | Placeholder |
| `terraform/` | Infrastructure as Code (network, cluster, DB, IAM) | Placeholder |
| `jenkins/` | `Jenkinsfile` CI/CD pipelines | Placeholder |
| `github-actions/` | GitHub Actions workflow `.yml` files | Placeholder |
| `monitoring/` | Prometheus configs, alert rules, Grafana dashboards | Placeholder |

Inside `frontend/`:

| File | Responsibility |
|------|----------------|
| `index.html` | Login view + dashboard view + Add Task modal (views toggled by JS, not separate pages) |
| `style.css` | All styling; design tokens as CSS custom properties; light/dark via `data-theme` on `<html>` |
| `script.js` | App logic in small functions: state → DOM helpers → utils → filtering → rendering → actions → controllers → `bindEvents` → `init` |
| `assets/` | Static media (currently empty) |
| `Dockerfile`, `nginx.conf`, `.dockerignore` | Production container setup |

<!--
  WHY: Removes guessing about languages, versions, and tools. List only what's
  architecturally significant, with versions where they matter.
-->
## Technologies Used

**Currently in use**
- Frontend: **vanilla HTML5, CSS3, JavaScript (ES6+)** — *no frameworks, no build step, no npm*.
- Container: **Docker**, base image `nginx:1.27-alpine` (pinned — never `:latest`).
- Web server: **Nginx** (custom `frontend/nginx.conf`: gzip, asset caching, SPA fallback).
- VCS: **Git** with **Conventional Commits**.

**Planned (not yet present)**
- Backend (language/framework TBD), Kubernetes, Terraform, Jenkins, GitHub Actions, Prometheus, Grafana.

> Do not introduce a frontend framework, bundler, or `package.json` unless the
> user explicitly asks — "no build step" is a deliberate choice for this layer.

<!--
  WHY: These are the exact, copy-pasteable commands Claude can run to work and
  self-verify. Correct commands turn Claude from "suggests" into "does + checks".
-->
## Commands / Running the Project

**Run the frontend locally (no build needed):**
```bash
cd frontend
python3 -m http.server 8080      # then open http://localhost:8080
# or simply: open index.html
```

**Build & run the frontend container:**
```bash
cd frontend
docker build -t taskflow-frontend:local .
docker run --rm -p 8080:8080 taskflow-frontend:local   # http://localhost:8080
```

**Check container health (defined via HEALTHCHECK in the Dockerfile):**
```bash
docker ps            # STATUS column shows (healthy) once up
```

> There is no test suite, linter, or backend to run yet. When those layers are
> added, document their exact commands here — this section is the first place
> Claude (and new contributors) will look.

<!--
  WHY: Claude can create branches/commits/PRs. Stating conventions makes that
  output land-ready and consistent with existing history.
-->
## Git Conventions

- **Conventional Commits** are required: `type(scope): summary`.
  - Common types: `feat`, `fix`, `docs`, `chore`, `refactor`, `ci`, `build`, `test`.
  - Scope = the layer/folder, e.g. `feat(frontend):`, `chore(docker):`, `ci(github-actions):`.
  - Example (from history): `feat(frontend): create TaskFlow dashboard UI`.
- Keep the summary imperative and under ~72 chars.
- The primary branch for PRs is **`main`**. Branch off it as `feat/<desc>` or `fix/<desc>`.
- Commit or push **only when the user asks**. Never commit secrets or `.env` files.

<!--
  WHY: Docker is the one fully-built infra layer. Capturing its conventions
  keeps future Dockerfiles consistent with the good practices already in place.
-->
## Docker Workflow

The existing `frontend/Dockerfile` sets the standard for this repo. When writing
Dockerfiles for other services, follow the same practices:

- **Pin base image versions** (e.g. `nginx:1.27-alpine`) — never `:latest` in committed files.
- Use a **`.dockerignore`** to keep the build context small (exclude `.git`, `*.md`, `node_modules`, logs).
- Copy **only what's needed** into the image (be selective, not `COPY . .`).
- Add a **`HEALTHCHECK`**; target `127.0.0.1` (IPv4), not `localhost`, when Nginx binds IPv4 only.
- Use **exec-form `CMD`** (`["nginx", "-g", "daemon off;"]`) for correct signal handling.
- Prefer small, reproducible images (Alpine where practical).

<!--
  WHY: So Claude's code blends into the existing style. We document choices the
  code makes that a linter can't enforce — not generic "write clean code".
-->
## Coding Standards

**JavaScript (`frontend/script.js`)**
- Vanilla ES6+ only. No frameworks, no external runtime dependencies.
- Keep functions small and single-purpose, grouped by concern (state, rendering, actions, controllers).
- One `state` object is the source of truth; render from state rather than mutating the DOM ad hoc.
- Register listeners in `bindEvents`; use event delegation for dynamic lists.

**CSS (`frontend/style.css`)**
- Use CSS custom properties (design tokens) for colors/spacing/radius.
- Theme via the `data-theme` attribute on `<html>` — do not hard-code theme colors.
- Grid for the app shell, Flexbox for components; responsive via `auto-fit`/`minmax`.

**HTML (`frontend/index.html`)**
- Semantic markup; include accessibility touches (`aria-label`, dialog roles, `Escape` to close modals).

**General**
- Match the surrounding style and comment density of the file you're editing.
- Prefer clear, well-commented, teaching-quality code — this is a learning repo.

<!--
  WHY: This repo values explanatory comments and READMEs. Documenting the doc
  standard keeps new layers as well-explained as the frontend already is.
-->
## Documentation Standards

- Each major folder should get a `README.md` explaining its purpose and how to run it (see `frontend/README.md` as the model).
- Config files (Dockerfiles, nginx.conf, future manifests/pipelines) should carry **inline comments explaining the *why***, matching the existing frontend style.
- Update the root `README.md` and this `CLAUDE.md` when a placeholder layer becomes real.

<!--
  WHY: HARD constraints. This is the highest-value safety section — it stops
  Claude from tempting-but-wrong or irreversible actions.
-->
## Things Claude Should NOT Modify Without Asking

- **`.gitignore`** — it's carefully scoped (Java, Node, Terraform, secrets). Don't loosen secret-ignoring rules.
- **`frontend/Dockerfile` / `frontend/nginx.conf` / `frontend/.dockerignore`** — working production config; propose changes, don't silently rewrite.
- **`README.md`** — the canonical architecture doc; keep it in sync, don't restructure without asking.
- **Never** commit or create `.env`, secrets, API keys, tokens, or credentials.
- **Never** switch the frontend to a framework/bundler or add `package.json` without explicit approval.
- **Never** delete `.gitkeep` files unless the folder is being filled with real content.
- **Do not** run `git commit`/`git push` unless the user asks.

<!--
  WHY: Turns the repo's "next steps" into concrete guidance so future work
  (by Claude or humans) lands in the right place, in the right order.
-->
## Future Roadmap

Layers are expected to be built roughly in this order (each fills a placeholder folder):

1. **Backend** (`backend/`) — API for real task CRUD + auth; then wire the frontend to it.
2. **Docker Compose** (`docker/`) — run frontend + backend together locally.
3. **Kubernetes** (`kubernetes/`) — Deployments, Services, Ingress, ConfigMaps/Secrets, HPA.
4. **Terraform** (`terraform/`) — provision network, cluster, DB, IAM as code.
5. **CI/CD** (`jenkins/` and/or `github-actions/`) — build → test → scan → deploy.
6. **Monitoring** (`monitoring/`) — Prometheus scrape configs, alerts, Grafana dashboards.

When starting a layer, add its commands to **Commands**, its conventions here,
and a `README.md` in that folder.

<!--
  WHY: Onboards future contributors (human or AI) so work stays consistent
  with the project's learning-focused, layer-by-layer approach.
-->
## How Future Contributors Should Work

1. Read this `CLAUDE.md` and the root `README.md` first to understand the layer model.
2. Work **one layer at a time**; keep each folder's scope to its stated purpose.
3. Follow the existing conventions: Conventional Commits, pinned image versions, well-commented config, semantic/accessible frontend code.
4. Add or update the relevant `README.md` and this file when you implement a new layer.
5. Verify changes locally (run the site / build the container) before committing.
6. Never introduce secrets, and keep dependencies minimal and justified.
