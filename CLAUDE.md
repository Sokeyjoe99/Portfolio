# CLAUDE.md: Instructions for AI Coding Agents

## Project
A personal portfolio website for a networking/systems administration student targeting Platform, Infrastructure, and DevOps Engineer roles. It is a course final project graded on engineering process as much as the result.

## Stack and constraints
- Static site: plain HTML, CSS, and vanilla JavaScript in `/src`. No frameworks or build step unless the human explicitly approves one.
- No backend, no databases, no third-party trackers, no external CDN dependencies unless approved.
- Viewed locally via `run.bat` (Python `http.server`). No public hosting.
- Entry point must remain `src/index.html`.

## Working rules
1. **Spec first.** Read `docs/requirements.md`, `docs/ui-design.md`, and `architecture.md` before changing code. If a request conflicts with them, say so instead of silently choosing.
2. **Small steps.** One feature or fix per iteration. Explain what you changed and why.
3. **Do not invent content.** Use only the personal details and project descriptions the human provides. Leave clearly marked placeholders (`TODO:`) rather than fabricating experience, metrics, links, or credentials.
4. **No unrequested dependencies or files.** Ask before adding libraries, tools, or restructuring folders.
5. **Follow `security.md`.** No secrets, no inline event handlers, no `eval`, sanitize anything that touches the DOM from variable data.
6. **Accessibility baseline.** Semantic HTML, alt text, visible focus states, sufficient contrast, keyboard-navigable, responsive.
7. **Be honest about uncertainty.** If you are unsure an API or approach works, say so and suggest how to verify it.
8. **Logging.** When a prompt asks you to, you may APPEND one new entry to `docs/AI-LOG.md` using its template. Fill only the factual fields (phase, tool and model, goal, files changed) and write `TODO (owner)` for Verdict, My action, and Prompt improvement. Never edit or delete existing log entries. Never touch `/screenshots`; those are human-maintained evidence.
9. **Content source.** `docs/content.md` is the only source of facts for the site. Treat `[candidate]` items as draft copy without embellishing; show `TODO` items as visible placeholders. Obey its "Do NOT publish" list.
10. **Read order and context budget.** Read only the files a prompt names. `docs/ui-design.md` is a large design brief reserved for the design-refinement pass; do not read it unless a prompt tells you to.

## Page set
`index.html` (Home), `about.html`, `gear.html`, `projects.html`. Header, nav and footer markup is intentionally duplicated on every page (no build step, no JS includes).

## Code style
- Readable over clever; comment non-obvious decisions.
- CSS custom properties for colors/spacing; mobile-first layout.
- Keep JS small and in separate files under `src/js/`.

## Definition of done (per iteration)
- Page loads with no console errors.
- Matches the relevant user stories' acceptance criteria.
- Checked at mobile and desktop widths.
- Human has reviewed the diff.

## Tool roles in this project
- Local model: initial generation from specs.
- Claude: refinement, review, documentation.
- GPT: design finalization and testing.
