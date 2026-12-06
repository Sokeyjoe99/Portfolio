# Architecture

_Draft. Finalize during the system design phase; record the reasoning for each decision._

## Overview
A static, client-side website served from the `src/` folder. No backend or database.

## Planned structure
```
src/
  index.html
  css/
  js/
  assets/
```

## Decisions
| # | Decision | Alternatives considered | Rationale |
|---|---|---|---|
| 1 | Static HTML/CSS/JS | React/Vite, static site generator | _TODO: confirm in planning_ |
| 2 | Local serving via Python `http.server` (`run.bat`) | Opening `index.html` directly, Node server | _TODO_ |
| 3 | _TODO_ | | |

## Constraints
- No public hosting; local viewing only.
- Minimal dependencies to keep the project reviewable.

## Components
_TODO: page sections, content data approach, navigation, theming._
