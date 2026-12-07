# Architecture

_Draft. Finalize during the system design phase; record the reasoning for each decision._

## Overview
A static, client-side website served from the `src/` folder. No backend or database.

## Planned structure
```
src/
  index.html  about.html  gear.html  projects.html
  css/   tokens.css  styles.css
  js/    nav.js  projects.js
  assets/
```

## Decisions
| # | Decision | Alternatives considered | Rationale |
|---|---|---|---|
| 1 | Static HTML/CSS/JS | React/Vite, static site generator | _TODO: confirm in planning_ |
| 2 | Local serving via Python `http.server` (`run.bat`) | Opening `index.html` directly, Node server | _TODO_ |
| 3 | Four separate HTML pages with duplicated header/nav/footer | Single-page app; JS `fetch` includes; static site generator | No build step; works without JS; simplest for a small model to follow. Cost: repeated markup (accepted). _Proposed; owner confirms._ |
| 4 | CSS variables in `tokens.css`, separate from `styles.css` | Hard-coded colors | Lets the design brief be applied later by swapping one file |
| 5 | Content lives in `docs/content.md` and is hand-copied into HTML | JSON data file rendered by JS | Keeps content auditable for the no-fabrication rule. _Revisit for Projects cards if editing proves painful._ |

## Constraints
- No public hosting; local viewing only.
- Minimal dependencies to keep the project reviewable.

## Components
_TODO: page sections, content data approach, navigation, theming._
