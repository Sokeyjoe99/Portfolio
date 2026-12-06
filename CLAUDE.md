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
8. **Do not touch** `/screenshots` or `docs/AI-LOG.md` (human-maintained evidence).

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
