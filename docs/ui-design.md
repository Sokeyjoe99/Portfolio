# Portfolio UI Design Specification

**Document purpose:** Define the visual system, page structure,
interaction patterns, and implementation expectations for a personal web
portfolio. This document is intended to be handed to another AI model or
developer as the source of truth for designing and implementing the
interface.

**Current status:** Design direction and structural requirements.
Replace bracketed content such as `[Your Name]` with confirmed portfolio
content. Do not invent biography details, skills, project outcomes, or
contact information.

------------------------------------------------------------------------

## 1. Product goals and audience

### Primary goal

Create a polished personal portfolio that introduces its owner,
communicates their interests and capabilities, and makes it easy for
visitors to explore selected work and understand the tools used to
create it.

### Intended audience

-   Recruiters and hiring managers evaluating skills and communication.
-   Developers, designers, and technical peers interested in the owner's
    work.
-   General visitors who want a quick understanding of the person behind
    the projects.

### Experience principles

1.  **Clear before clever:** Visitors should understand what the site is
    and where to go within a few seconds.
2.  **Work is the evidence:** Projects should be prominent and explain
    the owner's contribution, process, and results.
3.  **Personality without clutter:** The design should feel personal and
    distinctive without sacrificing readability.
4.  **Consistent interaction:** Navigation, buttons, cards, and links
    should behave predictably across every page.
5.  **Responsive by default:** The experience must work well on phones,
    tablets, laptops, and wide desktop displays.

------------------------------------------------------------------------

## 2. Information architecture

Use four primary destinations:

1.  **Home** --- A concise introduction and a curated overview of the
    portfolio.
2.  **About Me** --- Background, interests, skills, and a short personal
    introduction.
3.  **Gear & Tools** --- Hardware, software, platforms, and tools the
    owner uses, with context about how they are used.
4.  **Projects** --- A browsable collection of projects, with individual
    project details where appropriate.

The site should use a shared header/navigation and footer across all
destinations.

### Suggested routes

  Page           Suggested route       Purpose
  -------------- --------------------- --------------------------------------
  Home           `/`                   Introduction and featured content
  About Me       `/about`              Personal background and capabilities
  Gear & Tools   `/gear` or `/tools`   Equipment and software overview
  Projects       `/projects`           Project index and discovery

If the implementation uses a single-page application, preserve these as
distinct navigable sections or routes and ensure browser history, direct
links, and refresh behavior work correctly.

------------------------------------------------------------------------

## 3. Layout and navigation

### Global page frame

-   Use a centered content container with a comfortable maximum width of
    approximately **1120--1240 px** on large screens.
-   Use consistent horizontal page padding: approximately **24 px** on
    desktop, **20 px** on tablet, and **16 px** on small mobile screens.
-   Keep the main content visually separated from the background through
    subtle surface-color changes, borders, and spacing rather than heavy
    shadows.
-   Use a consistent vertical rhythm between the header, page title,
    content sections, and footer.

### Header and primary navigation

-   Place the site name or a simple monogram/wordmark on the left.
-   Place the four primary navigation links on the right on desktop.
-   Indicate the current page with a clear active state, such as a blue
    underline, brighter text, or a subtle filled surface.
-   Keep the header compact. A sticky header is acceptable if it does
    not consume excessive screen space or obscure anchor targets.
-   On mobile, replace the horizontal navigation with a clearly labeled
    menu button. The menu must be keyboard-operable and expose its
    expanded/collapsed state to assistive technology.
-   Include a visible focus state for every navigation item.
-   Do not rely on color alone to communicate the active route.

### Footer

Include: - A compact repeat of the main navigation. - Relevant contact
or social links, only when real destinations are supplied. - A small
copyright line using the correct owner name and current year. - Optional
link to a résumé/CV if one is provided.

### Home page

Recommended section order:

1.  **Hero**
    -   Display `[Your Name]` prominently.
    -   Add a concise role or positioning statement, such as
        `[Role / area of focus]`.
    -   Include a short supporting sentence that explains what the owner
        works on or enjoys building.
    -   Provide one primary call to action: **View Projects**.
    -   Provide one secondary action: **About Me** or **Contact**,
        depending on whether contact details are available.
    -   Optional: include a portrait, abstract visual, or restrained
        technical illustration. Do not use a generic stock-photo hero by
        default.
2.  **Featured projects**
    -   Show two or three selected projects.
    -   Each card should include a project name, short summary, relevant
        category/technology tags, and a clear link to details or the
        live project.
    -   Use consistent card dimensions and image treatment.
3.  **Short introduction**
    -   A brief paragraph that gives visitors a reason to explore the
        About page.
    -   Link to **About Me**.
4.  **Tools snapshot**
    -   Show a small selection of relevant tools or technology
        categories.
    -   Link to **Gear & Tools**.
5.  **Optional closing call to action**
    -   Invite visitors to explore the work or make contact, if a valid
        contact route exists.

Keep the home page focused. It should preview the rest of the site
rather than repeat every detail from the other pages.

### About Me page

Recommended content: - Page title and a short introductory statement. -
A longer biography split into readable paragraphs. - Areas of interest
or specialization. - Skills grouped by meaningful category rather than
presented as one long keyword list. - Optional education, experience,
certifications, or milestones, but only when accurate information is
available. - Optional portrait or personal visual. - Links to projects
that demonstrate the skills discussed.

Use a readable text column (roughly **60--75 characters per line** where
practical). Avoid an oversized wall of text.

### Gear & Tools page

Organize the page into clear categories. Possible categories include: -
**Hardware:** PC components, peripherals, audio equipment, networking
equipment, or other relevant devices. - **Software & Development:**
Editors, IDEs, languages, frameworks, operating systems, and development
utilities. - **Creative & Productivity:** Design, documentation, media,
and productivity tools. - **Platforms & Services:** Hosting, version
control, cloud services, or self-hosted platforms.

For each item, show: - Name and optional logo/icon. - Category. - A
concise explanation of what it is used for. - Optional model/version
details when useful and accurate.

Do not turn this page into an unannotated shopping list. Explain the
practical role each tool plays. Avoid implying endorsement or
professional expertise solely because a tool is listed.

### Projects page

-   Present projects in a responsive grid.
-   Include optional category filters only if there are enough projects
    to make filtering useful.
-   Each project card should show a title, concise description, category
    or technology tags, and an appropriate thumbnail or visual.
-   Use consistent image aspect ratios and card structure.
-   Provide a clear path to a project detail view or external
    repository/demo.

A project detail view should include, where available: - Project
overview and goal. - Problem or motivation. - Owner's role and specific
contributions. - Technologies and tools used. - Important design or
implementation decisions. - Challenges and how they were addressed. -
Screenshots, diagrams, or a demo. - Outcome, current status, and lessons
learned. - Links to source code or a live version, if public.

Distinguish personal work from team work. State the owner's actual
contribution rather than implying sole authorship of a collaborative
project.

------------------------------------------------------------------------

## 4. Visual style

### Overall direction

Use a **dark, modern, technical, and understated** visual identity. The
site should feel polished and contemporary, with cool blue accents
against layered charcoal and slate surfaces.

Avoid: - Excessive neon or cyberpunk effects. - Large gradients behind
every section. - Heavy glassmorphism that reduces text contrast. -
Constant animation or decorative motion. - Overuse of glowing borders,
shadows, and rounded pills. - Dense layouts that make the portfolio feel
like an admin dashboard.

Use blue as an accent for hierarchy and interaction, not as the
background for every component.

### Color palette

The following supplied colors form the core palette:

  -----------------------------------------------------------------------
  Color                   Hex                     Intended use
  ----------------------- ----------------------- -----------------------
  Deep background         `#0b0c10`               Main page background

  Primary surface         `#111318`               Header, footer, major
                                                  panels

  Secondary surface       `#181b22`               Cards and grouped
                                                  content

  Alternate surface       `#1e2130`               Raised panels, selected
                                                  navigation, input
                                                  backgrounds

  Slate surface           `#2a2f42`               Hover surfaces, subtle
                                                  emphasis, selected
                                                  controls

  Primary blue            `#4f8ef7`               Primary buttons, links,
                                                  active indicators

  Light blue              `#7eb8f7`               Hover accents,
                                                  secondary highlights,
                                                  icons

  Muted slate             `#5a6080`               Decorative details and
                                                  subdued UI accents

  Deep slate              `#3a4060`               Borders, dividers,
                                                  subdued interactive
                                                  surfaces
  -----------------------------------------------------------------------

#### Color usage rules

-   Use `#0b0c10` as the default page background.
-   Use `#111318` and `#181b22` to create surface hierarchy.
-   Use `#1e2130` and `#2a2f42` sparingly for raised or emphasized
    regions.
-   Use `#4f8ef7` for primary actions and important links.
-   Use `#7eb8f7` for hover/focus accents and secondary highlights.
-   Use `#3a4060` for subtle borders and separators.
-   Use `#5a6080` mainly for decorative or muted elements. Do not use it
    for small body text unless contrast has been verified.

The supplied palette does not define readable foreground text colors.
Add neutral text tokens: - **Primary text:** near-white,
e.g. `#e8eaf0`. - **Secondary text:** cool light gray, e.g. `#b2b7c5`. -
**Muted text:** a lighter neutral gray chosen only after contrast
testing. - **Disabled text:** clearly distinguishable from active text
while remaining legible.

Check all foreground/background combinations against WCAG contrast
requirements. Do not assume that a color is accessible simply because it
looks bright on a dark background.

### Suggested design tokens

``` css
:root {
  color-scheme: dark;

  --color-bg: #0b0c10;
  --color-surface-1: #111318;
  --color-surface-2: #181b22;
  --color-surface-3: #1e2130;
  --color-surface-hover: #2a2f42;

  --color-accent: #4f8ef7;
  --color-accent-hover: #7eb8f7;

  --color-slate-muted: #5a6080;
  --color-border: #3a4060;

  --color-text: #e8eaf0;
  --color-text-secondary: #b2b7c5;
  --color-text-muted: #9299aa;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  --content-max-width: 1200px;
}
```

These are starting tokens, not a substitute for contrast testing. Adjust
muted text and border usage as necessary.

### Typography

-   Prefer a clean sans-serif family with strong screen readability.
-   Suitable directions include **Inter**, **Manrope**, or a system
    sans-serif stack.
-   Use a restrained type scale:
    -   Hero heading: approximately 48--64 px desktop; 36--44 px mobile.
    -   Page heading: approximately 36--48 px desktop; 30--36 px mobile.
    -   Section heading: approximately 24--30 px.
    -   Card heading: approximately 18--22 px.
    -   Body: approximately 16--18 px with 1.5--1.7 line height.
    -   Small metadata: approximately 13--14 px, while remaining
        comfortably readable.
-   Use weight and spacing to establish hierarchy. Avoid using many
    different font families or weights.
-   Keep paragraph line length moderate for comfortable reading.
-   Use monospace typography selectively for code snippets, command
    examples, or technical labels---not for general body copy.

### Spacing and shape

Use a consistent spacing scale based on 4 px: - 4 px: icon/text
micro-spacing. - 8 px: compact control spacing. - 12--16 px: related
content. - 24 px: standard component spacing. - 32--40 px: section
subgroups. - 48--64 px: major section separation. - 80--112 px: large
desktop section separation where appropriate.

Use modest corner radii: - Small controls: 6 px. - Buttons and standard
cards: 8--10 px. - Larger panels: 12--14 px.

Prefer subtle 1 px borders and restrained shadows. Cards should be
distinguishable from the background without looking heavily elevated.

------------------------------------------------------------------------

## 5. Components and interaction design

### Buttons

Define three button styles:

1.  **Primary**
    -   Blue background (`#4f8ef7`) with a sufficiently dark foreground.
    -   Used for the most important action in a section.
    -   Clear hover, focus-visible, active, and disabled states.
2.  **Secondary**
    -   Dark surface or transparent background with a visible slate
        border.
    -   Used for secondary actions such as About Me or external links.
    -   Hover should brighten the surface or border.
3.  **Text / link button**
    -   No filled background.
    -   Uses the accent blue and a clear hover/focus treatment.
    -   Used for low-emphasis actions and inline navigation.

Button rules: - Use action-oriented labels such as **View Projects**,
**Read More**, or **View Source**. - Keep button heights around 40--48
px for comfortable pointer and touch use. - Do not use buttons for
navigation if a normal link is semantically appropriate. - Every button
must perform a real action. Do not display placeholder controls that
appear functional but do nothing.

### Cards

-   Use a consistent surface, border, radius, and internal padding.
-   Make the title and primary action easy to identify.
-   Keep descriptions concise and avoid excessive metadata.
-   If the whole card is clickable, ensure it has a clear focus state
    and valid link semantics.
-   Do not nest buttons or links inside another clickable link.

### Links

-   Use blue for links, with an additional underline or other non-color
    hover/focus cue.
-   Ensure external links are identifiable where appropriate.
-   Use descriptive link text rather than vague labels such as "click
    here."

### Tags and badges

-   Use muted slate surfaces with readable text.
-   Reserve bright blue for selected or especially important tags.
-   Keep tag wording short and consistent.
-   Do not use tags as the only way to communicate important project
    information.

### Forms and inputs

If a contact form or search/filter control is added: - Provide
persistent visible labels. - Use clear focus, error, success, and
disabled states. - Explain validation errors in text. - Do not rely on
placeholder text as the only label. - Ensure controls are usable by
keyboard and screen reader.

### Motion and feedback

-   Keep transitions subtle, generally around 150--220 ms.
-   Use motion to communicate hover, focus, expansion, or
    navigation---not as decoration.
-   Respect `prefers-reduced-motion`.
-   Avoid parallax, large animated backgrounds, and scroll-triggered
    effects that interfere with reading.

------------------------------------------------------------------------

## 6. Responsive behavior

Use a mobile-first layout and adapt the composition as available space
increases. Suggested breakpoints:

  -----------------------------------------------------------------------
  Range                               Layout behavior
  ----------------------------------- -----------------------------------
  Small mobile: below 600 px          Single column; compact header;
                                      stacked hero actions

  Large mobile / small tablet:        Mostly single column; allow compact
  600--767 px                         two-column groups when readable

  Tablet: 768--1023 px                Two-column project/tool grids where
                                      appropriate

  Desktop: 1024--1279 px              Full navigation; two- or
                                      three-column grids

  Wide desktop: 1280 px and above     Centered max-width container;
                                      preserve readable line lengths
  -----------------------------------------------------------------------

### Required responsive rules

-   Prevent horizontal page scrolling at all supported widths.
-   Collapse the desktop navigation into a mobile menu at an appropriate
    breakpoint.
-   Stack hero content and actions on narrow screens.
-   Change project and tool grids from three columns to two and then one
    as space decreases.
-   Ensure cards can grow vertically when text wraps.
-   Scale headings fluidly without clipping or awkward line breaks.
-   Keep images responsive with explicit aspect ratios or intrinsic
    dimensions to reduce layout shift.
-   Maintain comfortable touch targets; aim for at least **44 × 44 CSS
    px** for primary interactive targets.
-   Do not hide important content solely to simplify the mobile layout.
-   Test at narrow widths, including approximately 320 px, as well as
    common tablet and desktop widths.

------------------------------------------------------------------------

## 7. Accessibility

Target **WCAG 2.2 AA** where practical.

### Semantics and structure

-   Use semantic landmarks: `header`, `nav`, `main`, and `footer`.
-   Use one clear `h1` per page and maintain a logical heading
    hierarchy.
-   Use real links for navigation and real buttons for actions.
-   Give meaningful images descriptive alt text. Use empty alt text for
    purely decorative images.
-   Provide accessible names for icon-only controls.

### Keyboard access

-   All navigation and interactive elements must be reachable and
    operable by keyboard.
-   Use a visible `:focus-visible` style with sufficient contrast.
-   Do not remove the browser outline without replacing it with an
    equally clear focus indicator.
-   Ensure menus and dialogs, if used, support Escape and sensible focus
    management.
-   Avoid keyboard traps.

### Color and readability

-   Meet WCAG AA contrast ratios: generally **4.5:1** for normal text
    and **3:1** for large text and meaningful UI graphics.
-   Do not communicate status, selection, or errors using color alone.
-   Support browser zoom up to 200% without loss of content or
    functionality.
-   Avoid very small text for metadata and labels.

### Motion and media

-   Respect `prefers-reduced-motion`.
-   Do not autoplay audio or video.
-   Provide captions or transcripts for meaningful audio/video content.
-   Avoid flashing content.

### Forms and errors

-   Associate labels with inputs.
-   Identify errors in text and associate them with the relevant field.
-   Announce important dynamic status changes to assistive technology
    where appropriate.
-   Preserve entered values when validation fails.

------------------------------------------------------------------------

## 8. Design decisions and rationale

  -----------------------------------------------------------------------
  Decision                            Rationale
  ----------------------------------- -----------------------------------
  Dark charcoal foundation            Creates a cohesive, low-glare
                                      technical aesthetic and lets
                                      content stand out.

  Blue as the primary accent          Provides a recognizable identity
                                      and draws attention to navigation
                                      and important actions.

  Multiple dark surface levels        Establishes depth and grouping
                                      without relying on large shadows or
                                      bright panels.

  Four clear top-level destinations   Makes the portfolio easy to scan
                                      and gives visitors predictable
                                      paths to personal information,
                                      tools, and work.

  Projects featured on the home page  Gives visitors immediate evidence
                                      of practical skills instead of
                                      requiring them to search for
                                      examples.

  Contextual Gear & Tools             Explains how equipment and software
  descriptions                        support real work, making the page
                                      more informative than a list of
                                      logos.

  Reusable component styles           Keeps the experience consistent and
                                      makes later implementation and
                                      maintenance easier.

  Mobile-first responsive design      Ensures the portfolio remains
                                      useful regardless of device or
                                      viewport.

  Accessibility as a baseline         Makes the site usable by more
                                      people and improves overall
                                      interaction quality.

  Restrained animation and effects    Keeps attention on the owner's work
                                      and avoids slowing or distracting
                                      from the experience.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 9. Content and asset requirements

Before implementation, gather or confirm: - Owner's display name and
preferred role/title. - A short hero statement. - Biography and areas of
interest. - Real skills and experience, grouped by category. - Gear and
tools, with accurate names and usage descriptions. - Project titles,
descriptions, screenshots, technology tags, and owner contributions. -
Public repository, demo, social, résumé, and contact URLs, where
applicable. - Portrait or other personal imagery, if desired.

### Content integrity rules

-   Do not fabricate experience, credentials, project metrics,
    employers, or testimonials.
-   Do not invent repository or social URLs.
-   Mark unfinished projects as in progress where appropriate.
-   If a detail is unknown, leave a clear placeholder or omit it rather
    than guessing.
-   Use concise, specific writing. Prefer concrete descriptions of what
    was built and why.

### Image direction

-   Prefer authentic screenshots, diagrams, project imagery, and
    owner-provided photos.
-   Use consistent image ratios within the same card grid.
-   Compress images and provide appropriate formats and dimensions.
-   Add alt text that communicates the purpose or relevant content of
    each non-decorative image.
-   Avoid generic stock imagery unless it serves a clear purpose.

------------------------------------------------------------------------

## 10. Implementation guidance and acceptance checklist

The implementation should use reusable components and shared design
tokens rather than page-specific styling that drifts over time.

Suggested reusable components: - `SiteHeader` - `MobileNavigation` -
`SiteFooter` - `PageContainer` - `PageHeading` - `PrimaryButton`,
`SecondaryButton`, and `TextLink` - `ProjectCard` - `ToolCard` or
`ToolListItem` - `Tag` - `Section`

### Acceptance checklist

#### Structure

-   [ ] Home, About Me, Gear & Tools, and Projects destinations exist.
-   [ ] Shared navigation and footer are consistent on every page.
-   [ ] Each page has a clear title and logical heading structure.
-   [ ] Project cards lead to a meaningful detail page, repository, or
    demo.

#### Visual design

-   [ ] The supplied palette is used consistently through design tokens.
-   [ ] Text and interactive elements have verified contrast.
-   [ ] Typography, spacing, borders, and radii follow the shared
    system.
-   [ ] Buttons, cards, tags, and links have consistent states.
-   [ ] The design feels clean and technical without excessive effects.

#### Responsive behavior

-   [ ] No horizontal overflow at 320 px and above.
-   [ ] Navigation works on touch and desktop.
-   [ ] Grids and hero sections adapt to narrow viewports.
-   [ ] Text and controls remain readable and usable at 200% zoom.

#### Accessibility

-   [ ] Keyboard navigation works throughout the site.
-   [ ] Focus indicators are visible.
-   [ ] Images have appropriate alt text.
-   [ ] Forms, if present, have labels and understandable errors.
-   [ ] Reduced-motion preferences are respected.
-   [ ] Contrast meets WCAG 2.2 AA targets.

#### Content and functionality

-   [ ] No placeholder links or nonfunctional buttons remain in the
    finished site.
-   [ ] No personal facts, project details, or metrics have been
    invented.
-   [ ] External links point to confirmed destinations.
-   [ ] The site is tested in current desktop and mobile browsers.

------------------------------------------------------------------------

## 11. Direction for the implementing model

Treat this document as the design source of truth. Build the four
requested destinations as a coherent portfolio, not as unrelated
templates. Start by implementing the shared layout, navigation,
typography, color tokens, and reusable components; then build each page
using those components.

When content is missing, use clearly labeled placeholders and keep the
content model easy to replace. Do not make up personal information.
Prioritize clarity, visual consistency, responsive behavior,
accessibility, and a strong presentation of projects over decorative
complexity.
