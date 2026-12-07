# Project Plan

_Status: DRAFT v1. Written with Claude; owner reviews and edits every section before it is treated as final._

## 1. Purpose
Build a personal portfolio website that presents the owner's background, projects, and technical setup to people hiring for Platform, Infrastructure, and DevOps Engineer roles. It doubles as the final project for the AI-Assisted Software Engineering course, so the development process (prompts, iteration, tool coordination, critical review) is documented as deliberately as the site itself.

## 2. Scope
**In scope (four pages):**
- **Home:** who the owner is, target roles, entry points to the other pages
- **About Me:** background, education, what the owner is focused on and learning
- **Gear and Tools:** hardware, software, and homelab setup, described at a high level
- **Projects:** a set of project entries (summary, role, technologies, status, link if public)

Plus shared navigation, footer, responsive layout, accessibility baseline, and a `mailto:`/profile-link contact section.

**Out of scope:** backend or database, contact form, blog, CMS, user accounts, analytics, public hosting, build tooling, frameworks.

## 3. Constraints
- Plain HTML, CSS, and vanilla JavaScript only; viewed locally through `run.bat`.
- Entry point is `src/index.html`; pages are `index.html`, `about.html`, `gear.html`, `projects.html`.
- **No fabricated content.** Every fact on the site comes from `docs/content.md`, which the owner approves. Missing information stays as a visible `TODO` placeholder.
- Public repository: no secrets, internal IP addresses, ports, or other details that map the owner's home network (see `security.md`).
- Course requirements: all six SDLC areas documented, more than one AI tool, screenshots of every prompt.
- Short timeframe: scope is kept to four static pages.

## 4. Assumptions
- Python 3 is installed on the machine used for viewing (needed by `run.bat`).
- A modern evergreen browser is used for viewing and grading.
- The grader will read the repository (README, docs, screenshots) and may or may not run the site; both must work.
- A local model can produce a reasonable first draft when given staged, small prompts.
- The long design brief from GPT (`docs/ui-design.md`) is the visual source of truth but is applied in a later pass, not in the first build.

## 5. AI workflow and milestones
| # | Milestone | Tool | Output |
|---|---|---|---|
| M1 | Plan, requirements, content source, prompts | Claude | `docs/plan.md`, `docs/requirements.md`, `docs/content.md`, `docs/prompts/*` |
| M2 | Design brief | GPT | `docs/ui-design.md` (done, held back for the review pass) |
| M3 | Initial build, staged: scaffold, then remaining pages | Local model | `src/` first version |
| M4 | Refinement: code review, structure, accessibility, security | Claude | revised `src/`, notes in AI-LOG |
| M5 | Design finalization and test strategy | GPT | updated `src/css/`, `docs/testing.md` |
| M6 | Verification and docs | Owner + tools | test results, README sections 4 and 5, final screenshots |

## 6. Risks and mitigations
| Risk | Mitigation |
|---|---|
| Local model fabricates experience or links | Content source file, `TODO` placeholder rule, owner reviews every diff |
| Local model drifts from the spec on large prompts | Staged prompts; limit what it reads; check against acceptance criteria after each stage |
| Design brief too large for the local model's context | Reserve it for the refinement pass; first build uses swappable CSS variables |
| Missing evidence of AI mistakes | Log every interaction in `docs/AI-LOG.md` as it happens; keep failed outputs and screenshots |
| Home-network details leak through the Gear page | Exclusion list in `docs/content.md`, checked in `security.md` review |

## 7. Definition of done
All requirements in `docs/requirements.md` met, tests in `docs/testing.md` executed, all six README sections complete, screenshots organized, repository verified public.
