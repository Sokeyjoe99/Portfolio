# Requirements

_Status: DRAFT v1. Written with Claude; owner reviews and edits._

## 1. Functional requirements
| ID | Requirement |
|---|---|
| FR-1 | The site has four pages: Home, About Me, Gear and Tools, Projects. |
| FR-2 | Every page shows the same navigation bar linking to all four pages and indicates the current page. |
| FR-3 | Home presents the owner's name, a one-sentence summary, the target roles, and links to the other pages. |
| FR-4 | About Me presents background, education focus, and current learning goals, using only approved content. |
| FR-5 | Gear and Tools lists hardware, software, and homelab setup in grouped categories. |
| FR-6 | Projects shows each project as a card with title, summary, technologies, status (completed / coursework / planned), and a link only when a public one exists. |
| FR-7 | Projects can be filtered or grouped by category (e.g. Infrastructure, Security, Software). Simple JS only. |
| FR-8 | A contact section offers a `mailto:` link and profile links (GitHub, LinkedIn). |
| FR-9 | Missing information is shown as a visible `TODO` placeholder, never invented. |
| FR-10 | `run.bat` serves the site locally and opens it in the default browser. |

## 2. Non-functional requirements
| ID | Requirement |
|---|---|
| NFR-1 | **Accessibility:** semantic HTML, one `h1` per page, alt text, visible focus, keyboard navigation, WCAG AA contrast. |
| NFR-2 | **Responsive:** usable from 360 px to 1920 px wide with no horizontal scrolling. |
| NFR-3 | **Performance:** no external requests, no frameworks; each page loads fast on a local server. |
| NFR-4 | **Security:** follows `security.md` (no inline handlers, no `eval`, no secrets, restrictive CSP). |
| NFR-5 | **Maintainability:** CSS variables for design tokens, small separate JS files, commented non-obvious code. |
| NFR-6 | **Portability:** works in current Chrome, Firefox, and Edge. |
| NFR-7 | **Privacy:** no home-network identifiers (IPs, ports, hostnames) published. |
| NFR-8 | **Honesty:** every claim on the site traces to an approved entry in `docs/content.md`. |

## 3. Personas (fictional, for design purposes)
**P1: Dana, technical recruiter.** Screens many candidates quickly. Needs to see in under a minute what roles the owner targets and what evidence supports them. Reads on desktop, sometimes phone.

**P2: Marcus, infrastructure team lead.** Hiring for platform/infra. Wants concrete evidence of operating real systems: what was built, with which tools, what went wrong and how it was fixed. Scans the Projects and Gear pages first.

**P3: Prof. Reyes, course instructor.** Evaluates the repository, not just the site. Needs the README, docs, and screenshots easy to navigate, and the site viewable with one command.

**P4: Sokey, the owner.** Wants to update content without touching layout, and reuse the site later for job applications.

## 4. User stories and acceptance criteria
| ID | Story | Acceptance criteria |
|---|---|---|
| US-1 | As Dana, I want to see the owner's target roles on the first screen so I can judge fit quickly. | Home shows name, summary, and target roles without scrolling at 1366x768. |
| US-2 | As Dana, I want navigation that works the same on every page so I don't get lost. | Nav is identical on all four pages; current page is visibly marked; all links resolve. |
| US-3 | As Marcus, I want project cards listing tools and status so I can assess depth. | Each card has summary, technologies, and status; planned or coursework items are labeled as such, not presented as production work. |
| US-4 | As Marcus, I want to filter projects by category so I can find infrastructure work. | Selecting a category shows only matching cards; "All" restores them; works by keyboard. |
| US-5 | As Marcus, I want the Gear page to show the owner's real setup without exposing their network. | Hardware and software are listed by category; no IP addresses, ports, or subnets appear anywhere. |
| US-6 | As Marcus, I want a clear way to contact the owner. | Contact section has a working `mailto:` link and profile links, or visible `TODO` placeholders until approved. |
| US-7 | As Prof. Reyes, I want to run the site with one command. | Double-clicking `run.bat` opens the home page; the README explains this. |
| US-8 | As Prof. Reyes, I want to see where AI was used and corrected. | README links to AI-LOG, prompts, and screenshots; logs include at least one rejected or corrected AI output. |
| US-9 | As a phone user, I want the layout to adapt so text stays readable. | At 360 px width no horizontal scroll, nav remains usable, tap targets are comfortably sized. |
| US-10 | As Sokey, I want to edit content in one place so updates are easy. | Page text is plain HTML in clearly commented sections; project data is easy to find and edit. |
| US-11 | As any visitor using a keyboard or screen reader, I want to use every page without a mouse. | All interactive elements are reachable and visibly focused; headings are in logical order. |

## 5. Traceability (to be completed during testing)
Each FR, NFR and US maps to a test in `docs/testing.md`.
