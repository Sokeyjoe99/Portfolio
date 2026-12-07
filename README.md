# Personal Portfolio (AI-Assisted Software Engineering Final Project)

> Status: **Drafting / planning phase.** Sections marked _TODO_ are completed as the project progresses.

## 1. Project Overview

- **Project name:** _TODO_
- **Purpose:** A personal portfolio site presenting my background, projects, and skills, aimed at Platform / Infrastructure / DevOps Engineer roles. It also serves as the graded final project for the AI-Assisted Software Engineering course.
- **Main features:** _TODO (finalize after requirements phase)_

## 2. Architecture Summary

_TODO. See [architecture.md](architecture.md) for the full write-up._

- Planned stack (to be confirmed in planning): static HTML/CSS/JavaScript in `/src`, no backend.
- No public hosting is planned; the site is viewed locally (see below).

## Running the Site Locally

Requirements: Python 3 on PATH (the `python` command or the `py` launcher).

**Windows:** double-click `run.bat` in the repo root, or from a terminal:

```bat
run.bat          :: serves on http://localhost:8000
run.bat 9000     :: serves on a custom port
```

The script serves the `src/` folder on `127.0.0.1` only (not exposed to your network) and opens your default browser. Press `Ctrl+C` in the terminal to stop it.

**Other platforms:**

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Then open http://localhost:8000.

## 3. AI Models and Tools Used

The project uses multiple tools with separate responsibilities, in this order:

| Stage | Tool | Role |
|---|---|---|
| Planning, requirements, context files | Claude | Drafted the project plan, requirements, personas, user stories, and the context files (`CLAUDE.md`, `architecture.md`, `security.md`) |
| Design brief | GPT (_TODO: exact model_) | Produced the detailed UI/UX brief (`docs/ui-design.md`: colors, themes, layouts, no-fabrication reminders); held back for the review pass because of its size |
| Initial creation | Local model (_TODO: model + runner_) | Generates the first version in two staged prompts (`docs/prompts/`): scaffold and Home, then remaining pages. Reads only the requirements and content source |
| Refinement | Claude | Reviews and refines the local model's output: code quality, structure, bugs, accessibility, security |
| Design finalization and testing | GPT (_TODO: exact model_) | Applies the full design brief to the site and finalizes the testing approach |

_TODO: add per-interaction detail and screenshot references as work proceeds (see `docs/AI-LOG.md`)._

## 4. AI Engineering Analysis

_TODO (fill from `docs/AI-LOG.md` at the end):_
- What AI tools did particularly well
- Where AI struggled or failed
- Tradeoffs and challenges
- Prompting strategies that worked and that did not

## 5. Engineering Reflection

_TODO:_
- How I would have approached this without AI
- What AI helped me accomplish more effectively
- What AI made more difficult or potentially worse
- What I learned about engineering software with AI

## 6. Supporting Documentation and Context Files

| File | Purpose |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Instructions and context given to AI coding agents |
| [architecture.md](architecture.md) | System architecture and technical decisions |
| [security.md](security.md) | Security considerations and requirements |
| [docs/plan.md](docs/plan.md) | Project plan: purpose, scope, constraints, assumptions, AI workflow milestones |
| [docs/requirements.md](docs/requirements.md) | Functional/non-functional requirements, personas, user stories |
| [docs/content.md](docs/content.md) | Approved source of all site content; guards against AI-fabricated claims |
| [docs/prompts/](docs/prompts/) | The staged prompts given to the local model (read list, task, logging rules) |
| [docs/ui-design.md](docs/ui-design.md) | UI/UX plan and design decisions |
| [docs/testing.md](docs/testing.md) | Testing strategy and results |
| [docs/AI-LOG.md](docs/AI-LOG.md) | Running log of AI interactions, mistakes, and corrections |
| [screenshots/](screenshots/) | Screenshots of all prompts, intermediate steps, and the finished app |

## Repository Layout

```
/src            the website
/docs           plan, requirements, content source, prompts, design, testing, AI log
/screenshots    prompt and app screenshots (see naming convention in docs/AI-LOG.md)
run.bat         local launcher (Windows)
```
