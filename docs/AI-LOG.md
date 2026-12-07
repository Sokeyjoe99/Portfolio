# AI Interaction Log

Update this after every AI interaction. It feeds README sections 3-5.

## Screenshot naming convention
`NN-phase-tool-topic.png`, e.g. `01-planning-claude-scope.png`, `07-impl-localmodel-first-draft.png`

## Entry template
### NN: Title
- **Phase:** planning / requirements / design / implementation / testing / docs
- **Tool and model:**
- **Goal:**
- **Prompt (summary) + screenshot:**
- **Result:**
- **Verdict:** useful / partly useful / wrong / misleading
- **My action:** accepted / modified / rejected, and why
- **Prompt improvement (if any):** before -> after

## Entries
### 01: Stage1-scaffold-initial-files
- **Phase:** implementation
- **Tool and model:** Local model (qwen3.5 9b)
- **Goal:** Create the Stage 1 scaffold files under src/: index.html (Home page), css/tokens.css (design tokens), css/styles.css (layout and components), js/nav.js (navigation highlighting)
- **Files created or changed:** 
  - src/index.html (Home page with semantic structure, hero content from docs/content.md)
  - src/css/tokens.css (CSS custom properties: colors, spacing, font sizes, radius)
  - src/css/styles.css (mobile-first layout and reusable components using tokens)
  - src/js/nav.js (marks current page link with aria-current="page")
- **Verdict:** TODO (owner)
- **My action:** TODO (owner)
- **Prompt improvement:** TODO (owner)



