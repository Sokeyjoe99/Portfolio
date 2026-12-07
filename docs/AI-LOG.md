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


### 02: Stage2-pages-and-filtering
- **Phase:** implementation
- **Tool and model:** Claude with human verification (Cline project)
- **Goal:** Create Stage 2 pages (about.html, gear.html, projects.html) with contact section in all pages, js/projects.js filtering functionality, .hidden class for filter toggling
- **Files created or changed:** 
  - src/about.html (About Me page with background, learning goals, TODO placeholders)
  - src/gear.html (Gear & Tools with Hardware/Software/Currently exploring sections)
  - src/projects.html (Projects grid with category filters and project cards)
  - src/js/projects.js (Filtering logic using addEventListener, aria-pressed states)
  - src/css/styles.css (added .hidden utility class for filtering)
  - Updated all pages with FR-8 contact section (mailto:TODO, GitHub/LinkedIn TODO placeholders)
- **Prompt summary:** Continue portfolio build Stage 2 per docs/requirements.md; copy header/nav/footer from index.html exactly; add project cards with status labels and category filters; keep TODO placeholders visible for missing contact info.
- **Result:** All four pages created (Home existed, About/Gear/Projects added), filtering working, contact section present on all pages.
- **Verdict:** useful
- **My action:** accepted the implementation with content from docs/content.md only, preserved TODO placeholders as required.
- **Prompt improvement:** N/A



