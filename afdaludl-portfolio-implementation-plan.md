# Website Improvement Implementation Plan

## Project: afdaludl Portfolio --- Nocturne Studio

**Document purpose:** This document is an implementation brief for an AI
coding agent working inside the existing portfolio repository. Follow it
as an engineering task specification. Inspect the repository before
changing anything, preserve the existing architecture, and implement the
improvements incrementally.

------------------------------------------------------------------------

## 1. Project objective

Refine the existing personal portfolio website so it feels more
polished, distinctive, readable, and credible to recruiters and
freelance clients.

The website already has an established visual identity:

-   **Direction:** Nocturne Studio --- Dark Editorial × Electric Accents
-   **Primary background:** `#101116`
-   **Surface:** `#191B24`
-   **Elevated surface:** `#292D3A`
-   **Primary text:** `#F2F0E8`
-   **Muted text:** `#A4A6B3`
-   **Primary accent / CTA:** `#C8F169` (electric lime)
-   **Secondary accent / interaction:** `#8290FF` (digital indigo)
-   **Tertiary accent:** `#FF806B` (soft coral)
-   **Typography direction:** Space Grotesk + DM Mono

Do **not** replace the visual identity or rebuild the site from scratch.
Improve the existing React implementation while retaining its component
structure, content model, routing/interaction behavior, and established
design language wherever practical.

### Primary outcomes

1.  Make the Projects section the strongest proof-of-work section.
2.  Make the Hero more focused, with a clear visual hierarchy.
3.  Replace placeholder assets with genuine project, education, and
    certification imagery wherever the correct assets already exist.
4.  Improve readability and scanability in About, Experience, Expertise,
    and Certifications.
5.  Ensure the whole experience remains responsive, accessible, and
    performant.
6.  Preserve factual accuracy. Do not invent project outcomes, metrics,
    responsibilities, dates, or skills.

------------------------------------------------------------------------

## 2. Mandatory workflow for the coding agent

Before implementation:

1.  Inspect the entire repository, including `package.json`, build
    configuration, `src/`, `public/`, assets, and all relevant
    stylesheets.
2.  Identify the current component hierarchy and data sources. Reuse
    existing components and data structures unless there is a clear
    technical reason to change them.
3.  Run the existing development build or production build to establish
    a baseline. Record any pre-existing errors.
4.  Locate all placeholder images, generic links, TODOs, and
    inconsistent content.
5.  Check the actual image assets available in the repository before
    adding or referencing new files.
6.  Do not remove existing features such as project detail modals,
    filters, navigation, animations, or copy-to-clipboard interactions
    unless replacing them with equivalent or better behavior.

During implementation:

-   Work section by section, not through a wholesale rewrite.
-   Prefer small, maintainable component and CSS changes.
-   Keep content data separate from presentation where the project
    already follows that pattern.
-   Reuse design tokens and shared components.
-   Avoid adding dependencies unless genuinely necessary.
-   Do not fabricate screenshots or use decorative mockups as if they
    were real project screenshots.
-   Do not add fake client logos, testimonials, metrics, or employment
    claims.
-   If a required asset or fact is unavailable, leave a clearly
    documented TODO rather than inventing it.

After implementation:

1.  Run the production build and fix all errors introduced by the
    changes.
2.  Run linting and tests if scripts are available.
3.  Check the site at desktop, tablet, and mobile widths.
4.  Check keyboard navigation, focus visibility, modal behavior, and
    reduced-motion behavior.
5.  Summarize files changed, key design decisions, tests/build results,
    and any remaining TODOs.

------------------------------------------------------------------------

## 3. Global visual system

### 3.1 Color usage

Use the existing palette consistently. If tokens already exist, update
or reuse them rather than creating duplicate variables.

  -----------------------------------------------------------------------
  Purpose                 Color                   Usage
  ----------------------- ----------------------- -----------------------
  Page background         `#101116`               Main page background

  Surface                 `#191B24`               Main cards and section
                                                  surfaces

  Elevated surface        `#292D3A`               Hover states, nested
                                                  surfaces, modal layers

  Primary text            `#F2F0E8`               Headlines and important
                                                  content

  Muted text              `#A4A6B3`               Supporting copy and
                                                  metadata

  Primary accent          `#C8F169`               Main CTA, key
                                                  highlights, selected
                                                  states

  Secondary accent        `#8290FF`               Links, interactive
                                                  details, restrained
                                                  highlights

  Tertiary accent         `#FF806B`               Occasional status or
                                                  decorative accent only
  -----------------------------------------------------------------------

Rules:

-   Lime is the primary action color. Do not use it on every decorative
    element.
-   Indigo is for secondary interactions and selected visual accents.
-   Coral is a rare accent, not a competing primary color.
-   Maintain readable contrast for all text and controls.
-   Avoid large, saturated gradients and excessive glow effects.
-   Avoid giving every section or card a different accent color.
-   Keep borders subtle and consistent.

### 3.2 Typography

-   Keep the existing typography direction: Space Grotesk for display
    and body hierarchy, DM Mono for metadata, labels, dates, and
    technical details.
-   Establish a clear scale for display headings, section headings, card
    titles, body copy, and metadata.
-   Avoid using oversized text where it causes awkward wrapping or
    pushes important content below the fold.
-   Use consistent line-height and letter spacing. Do not apply
    excessive uppercase tracking to long body copy.

### 3.3 Spacing, surfaces, and shape

-   Use a consistent spacing scale and shared container widths.
-   Keep section-to-section vertical rhythm consistent.
-   Use a small number of surface treatments rather than styling every
    card differently.
-   Prefer clean rectangular or softly rounded cards over excessive pill
    shapes.
-   Use borders, background contrast, and whitespace to establish
    hierarchy before adding shadows or glow.
-   Keep the page visually editorial and intentional, not like a generic
    dashboard template.

### 3.4 Motion and interaction

-   Keep motion subtle and purposeful.
-   Use animation to communicate entrance, hover, selection, or
    navigation---not as constant decoration.
-   Respect `prefers-reduced-motion` globally, not only for one
    component.
-   Avoid scroll-jacking or animations that make content difficult to
    access.
-   Ensure hover-only affordances also have visible focus and
    touch-friendly equivalents.

------------------------------------------------------------------------

## 4. Section-by-section implementation

## 4.1 Hero section

**Priority: High**

### Current direction to preserve

The existing Hero includes a large multi-line headline, profile
portrait, orbit/decorative elements, floating notes, CTA actions, and a
capability strip. Preserve the overall concept, but simplify the
composition.

### Required improvements

1.  Keep the main headline as the primary visual anchor.
2.  Keep the profile portrait prominent and visually balanced against
    the headline.
3.  Reduce decorative competition:
    -   Simplify the orbit treatment.
    -   Reduce the number of floating note elements where they compete
        with the portrait or headline.
    -   Keep decorative elements low contrast and behind the main
        content.
4.  Keep the primary CTA visually obvious using electric lime.
5.  Make secondary actions visually quieter.
6.  Refine the capability strip:
    -   Establish one clear primary highlight and supporting items.
    -   Use large figures only when the figures are verified and have
        clear context.
    -   Use concise labels and avoid giving every item identical visual
        weight.
7.  Check the hero at common laptop widths so the portrait, headline,
    and floating elements do not collide.
8.  On mobile, stack content intentionally. Do not simply shrink the
    desktop composition.

### Content integrity

The existing project-related figures (including `1 Wk → < 5 Min Batch`
and `60%+ Exam Cost Cut`) must be verified against the project data or
confirmed by the owner before being emphasized. Do not alter their
meaning or imply they apply to all projects.

### Acceptance criteria

-   The headline is immediately readable and remains the strongest
    element.
-   The portrait is not obscured by decorative elements.
-   CTA hierarchy is clear.
-   No overlap or clipping at desktop, tablet, or mobile widths.
-   Decorative elements do not interfere with reading or keyboard focus.

------------------------------------------------------------------------

## 4.2 About section

**Priority: Medium--High**

### Current direction to preserve

The section uses a two-column editorial layout: a large statement on one
side, profile copy and statistic cards on the other.

### Required improvements

1.  Make the main statement feel like a deliberate editorial
    introduction rather than a generic paragraph.
2.  Keep the supporting biography concise and easy to scan.
3.  Rebalance the statistics:
    -   Use one primary statistic or credential as the visual anchor.
    -   Present remaining facts as smaller supporting details.
    -   Do not make all statistics equally prominent.
4.  Improve the relationship between the two columns through spacing,
    alignment, and restrained surface contrast.
5.  Avoid excessive card nesting or multiple decorative borders.
6.  Preserve the factual profile information and existing content unless
    corrections are explicitly supported by the repository or confirmed
    by the owner.

### Acceptance criteria

-   The section can be understood quickly by scanning the statement and
    supporting details.
-   The layout feels editorial and balanced, not like a dashboard of
    statistic cards.
-   Body text remains comfortably readable on mobile.

------------------------------------------------------------------------

## 4.3 Projects section

**Priority: Highest**

This section should become the main proof-of-work area of the portfolio.

### Required layout direction

1.  Introduce a featured-project treatment for the strongest project.
2.  The featured project should receive more visual space than the other
    projects.
3.  Keep remaining projects in a consistent grid, ideally two columns on
    desktop and one column on narrow screens.
4.  Use actual application screenshots or genuine project visuals from
    the repository whenever available.
5.  Do not use generic stock images or invented UI screenshots to
    represent completed work.
6.  Make project titles, role/contribution, and short descriptions easy
    to scan.
7.  Show a concise technology stack without allowing tags to dominate
    the card.
8.  Make the whole card's clickability discoverable:
    -   Visible hover treatment.
    -   Visible keyboard focus treatment.
    -   Clear open/detail affordance.
    -   Touch users must not need hover to discover the action.
9.  Keep existing project filters or category controls if present and
    working.
10. Preserve existing project detail modal behavior, but improve its
    presentation into a concise case-study view.

### Featured-project card content hierarchy

Use this order where the data exists:

1.  Project category or type (small metadata).
2.  Project title (strongest text in the card).
3.  One-sentence summary.
4.  Genuine project screenshot or visual.
5.  User's role/contribution.
6.  Selected technology tags.
7.  Relevant links/actions.

Do not display empty fields. Do not fabricate a live demo, repository,
or client URL.

### Project detail modal / case study

Improve the modal to present available information in a clear order:

-   Project title and category.
-   Project overview / problem context.
-   Role and contribution.
-   Key implementation details.
-   Technology stack.
-   Genuine screenshots or gallery, if available.
-   Live project / repository links, only if valid and supplied.

Keep the modal focused. Avoid long unstructured paragraphs.

### Accessibility and behavior

-   Modal must close with Escape and an accessible close button.
-   Manage focus when the modal opens and closes.
-   Prevent background content from being keyboard-interactive while the
    modal is open.
-   Ensure modal content is scrollable on small screens.
-   Use semantic buttons/links, not clickable non-semantic containers
    without keyboard support.

### Acceptance criteria

-   One featured project is visibly more prominent than the rest.
-   Other project cards remain consistent and balanced.
-   Real screenshots are used where available.
-   Card interactions are discoverable without hover.
-   Modal is keyboard accessible and responsive.
-   No invented metrics, screenshots, or project claims.

------------------------------------------------------------------------

## 4.4 Expertise / Skills section

**Priority: Medium**

### Current direction to preserve

The section currently groups technical skills into category cards. Keep
the categorized approach, but make it communicate capability rather than
simply listing logos.

### Required improvements

1.  Organize skills by practical capability, using the categories that
    match the existing content. Possible groupings:
    -   Frontend Development
    -   Backend Development
    -   Data & Automation
    -   Mobile & Desktop Development
    -   Databases
    -   Tools & Infrastructure
2.  Add a short explanatory sentence for each category describing the
    kind of work it supports.
3.  Give greater visual prominence to core technologies the owner can
    use independently, without implying expert-level proficiency.
4.  Keep secondary or occasional tools visually quieter.
5.  Avoid excessive full-color brand logos. Brand colors may remain as
    small icon details, while the surrounding UI follows the portfolio
    palette.
6.  Ensure icon imports and references are valid. In particular, inspect
    the `siUbuntu` reference in `TechIcon.jsx` and confirm the
    corresponding export is imported correctly from the installed
    `simple-icons` package before use.

### Acceptance criteria

-   A recruiter can understand the owner's capability areas without
    reading every technology tag.
-   Core technologies are distinguishable from secondary tools.
-   No broken or undefined technology icons.
-   Skill categories remain readable and responsive.

------------------------------------------------------------------------

## 4.5 Experience section

**Priority: Medium**

### Current direction to preserve

The section uses a timeline and separates professional experience from
organizational experience. Preserve this structure if it remains clear.

### Required improvements

1.  Give the Software Developer internship at PT Bank Riau Kepri Syariah
    the strongest visual emphasis.
2.  Establish a clear hierarchy:
    -   Role.
    -   Organization.
    -   Period.
    -   Short summary.
    -   Key contributions.
3.  Keep the initially visible contribution list to approximately 3--4
    strong points where appropriate.
4.  Move supporting detail into an expandable area or detail view only
    if this improves scanability.
5.  Keep image galleries secondary to the actual experience information.
6.  Make organizational experience more compact than the main
    professional experience.
7.  Check all dates and durations for consistency. The current content
    contains multiple date ranges and an overall internship duration
    statement; do not silently reconcile or change these. Flag any
    mismatch for owner confirmation.

### Acceptance criteria

-   Professional experience is immediately identifiable.
-   Role, company, and period can be scanned quickly.
-   Contributions are concise and factual.
-   Organizational experience does not visually compete with the main
    internship.
-   Dates and duration claims are not silently altered.

------------------------------------------------------------------------

## 4.6 Education section

**Priority: Low--Medium**

### Required improvements

1.  Preserve the existing text-left / image-right card direction if it
    remains balanced.
2.  Check the available assets and use the genuine graduation photo
    `wisuda.jpeg` if it is the intended photo and is present in the
    repository.
3.  Replace the current `graduation-placeholder.svg` reference only
    after confirming the correct asset path and image.
4.  Make the Diploma IV qualification, institution, and GPA easy to
    scan.
5.  Keep GPA `3.66/4.00` accurate.
6.  On mobile, stack the photo and information without awkward cropping
    or excessive height.

### Acceptance criteria

-   No placeholder image remains when a suitable genuine image exists.
-   Education details remain accurate.
-   Image crop and card proportions work on mobile.

------------------------------------------------------------------------

## 4.7 Certifications section

**Priority: High**

### Required improvements

1.  Keep the existing filter behavior (e.g. All, Certifications,
    Courses) if it works correctly.
2.  Replace placeholder certificate/course visuals with genuine assets
    when available.
3.  Prioritize the most relevant credentials visually:
    -   BNSP Programmer
    -   MikroTik MTCNA
    -   TOEIC 865
4.  Keep other courses and learning records accessible, but visually
    secondary where appropriate.
5.  Add a clear way to inspect a certificate image at a larger size, if
    genuine certificate images are available.
6.  Avoid making cards excessively tall or text-heavy.
7.  Ensure filter controls are keyboard accessible and visibly indicate
    the selected filter.

### Acceptance criteria

-   Genuine certificate assets are used where available.
-   Primary credentials are easy to identify.
-   Filters work with mouse, keyboard, and touch.
-   No fake credential images or unsupported claims are introduced.

------------------------------------------------------------------------

## 4.8 Contact section

**Priority: Low**

### Required improvements

1.  Preserve the existing high-contrast contact panel and indigo
    treatment.
2.  Add or refine a concise invitation such as "Have a project in mind?
    Let's talk."
3.  Keep email as the primary contact action, but ensure it does not
    overwhelm the entire card.
4.  Preserve the copy-email interaction and provide accessible feedback.
5.  Keep social links secondary and verify each destination.
6.  Ensure long email text wraps correctly on small screens.

### Acceptance criteria

-   Email action is obvious and works.
-   Copy interaction provides feedback to assistive technology and
    visible users.
-   Social links point to real, verified destinations.
-   No horizontal overflow on mobile.

------------------------------------------------------------------------

## 4.9 Navbar and footer

**Priority: Medium**

### Required improvements

1.  Keep navigation minimal and consistent with the editorial style.
2.  Check whether the current number of navigation links and CTA buttons
    becomes crowded at tablet widths.
3.  Use a responsive menu or more compact navigation when necessary.
4.  Ensure active/hover/focus states are visually clear.
5.  Verify anchor links scroll to the correct section and do not hide
    headings behind a sticky navbar.
6.  Ensure the footer is visually quieter than the Contact section and
    does not introduce a new competing visual style.

### Acceptance criteria

-   Navigation remains usable at all supported widths.
-   All links work.
-   Focus state is visible.
-   Sticky navigation does not obscure section headings.

------------------------------------------------------------------------

## 5. Responsive design requirements

Test at minimum at these viewport widths:

-   **Large desktop:** 1440px
-   **Laptop:** 1280px
-   **Tablet:** 768px
-   **Mobile:** 390px
-   **Small mobile:** 320px

Responsive rules:

-   No horizontal page overflow.
-   No text clipped or overlapping.
-   Project grid becomes one column on narrow screens.
-   Hero elements reflow instead of shrinking into an unreadable
    composition.
-   Navigation remains usable without relying on hover.
-   Modals fit within the viewport and allow internal scrolling.
-   Images use intentional `object-fit` and `object-position` values.
-   Buttons and interactive targets are comfortably tappable.
-   Preserve readable body font sizes; do not solve layout issues by
    making text excessively small.

------------------------------------------------------------------------

## 6. Accessibility requirements

Apply these across the whole website:

-   Use semantic landmarks and heading order (`header`, `nav`, `main`,
    `section`, `footer` as appropriate).
-   Every meaningful image needs appropriate alternative text;
    decorative images should use empty alt text.
-   All interactive elements must be keyboard accessible.
-   Maintain visible focus indicators.
-   Do not communicate state using color alone.
-   Ensure sufficient text and control contrast.
-   Respect `prefers-reduced-motion` for all entrance, scroll, hover,
    and decorative animations.
-   Ensure modals have appropriate dialog semantics and focus
    management.
-   Ensure filter controls expose selected state accessibly.
-   Avoid clickable `div` elements where a button or anchor is
    appropriate.

------------------------------------------------------------------------

## 7. Content and asset audit

Perform an explicit audit of these items:

  -----------------------------------------------------------------------
  Item                                Required action
  ----------------------------------- -----------------------------------
  GitHub profile link                 Replace generic
                                      `https://github.com/` with the
                                      owner's confirmed profile URL. If
                                      unavailable, do not invent one;
                                      flag it for confirmation.

  Education image                     Verify and use `wisuda.jpeg` if it
                                      is the intended graduation image.

  Certification images                Locate genuine certificate assets
                                      and map them to the correct
                                      credential.

  Course images                       Locate genuine course assets where
                                      available.

  Project screenshots                 Use genuine screenshots from the
                                      repository or owner-provided
                                      assets.

  Project metrics                     Verify context and meaning before
                                      emphasizing any metric.

  Experience dates                    Flag inconsistencies and request
                                      owner confirmation; do not silently
                                      modify.

  External links                      Verify each URL and avoid
                                      placeholder destinations.

  Technology icons                    Confirm every referenced icon is
                                      imported and exported by the
                                      installed package.
  -----------------------------------------------------------------------

### Important factual constraints

The portfolio owner is an Applied Informatics Engineering graduate
targeting Software Engineer / Full-Stack Developer roles. Preserve the
existing factual profile and project content. Do not invent:

-   Revenue, user counts, performance improvements, or percentage gains.
-   Client endorsements or testimonials.
-   Employment dates or durations.
-   Project ownership beyond the owner's actual contribution.
-   Technologies not supported by the existing content.
-   Live URLs or GitHub repositories.

If a claim is unclear, mark it for owner review.

------------------------------------------------------------------------

## 8. Technical quality and performance

1.  Keep the current framework and build tooling unless a clear blocker
    exists.
2.  Avoid unnecessary dependency additions.
3.  Optimize image dimensions and formats where possible.
4.  Lazy-load below-the-fold images where appropriate.
5.  Avoid loading large animation assets before they are needed.
6.  Prevent layout shifts by defining image aspect ratios or dimensions.
7.  Check for React key warnings and console errors.
8.  Check for broken imports, undefined icon references, and dead links.
9.  Ensure animation libraries do not cause unnecessary re-renders.
10. Keep CSS maintainable; consolidate repeated values into existing
    tokens where appropriate.

------------------------------------------------------------------------

## 9. Suggested implementation phases

### Phase 0 --- Repository audit and baseline

-   Inspect repository and existing architecture.
-   Run baseline build.
-   Inventory assets and placeholders.
-   Record existing bugs and content inconsistencies.
-   Do not make visual changes until the baseline is understood.

**Deliverable:** short audit summary and list of files/components to
change.

### Phase 1 --- High-impact visual improvements

-   Refine Hero composition.
-   Redesign Projects layout with one featured project.
-   Improve project cards and case-study modal.
-   Replace available project placeholders with genuine project assets.

**Deliverable:** updated Hero and Projects sections.

### Phase 2 --- Content hierarchy and asset replacement

-   Refine About statistics and statement.
-   Improve Expertise category hierarchy.
-   Refine Experience layout and content density.
-   Use genuine Education and Certification assets where available.

**Deliverable:** updated About, Expertise, Experience, Education, and
Certifications sections.

### Phase 3 --- Navigation, Contact, and responsive polish

-   Refine navbar at tablet/mobile widths.
-   Polish Contact and footer.
-   Fix mobile layout, image crops, card spacing, and overflow.
-   Check all CTA and anchor interactions.

**Deliverable:** consistent responsive experience across the entire
page.

### Phase 4 --- Accessibility, performance, and QA

-   Implement global reduced-motion support.
-   Audit keyboard navigation and focus states.
-   Validate modal accessibility.
-   Optimize images and reduce layout shifts.
-   Run build, lint, and tests.
-   Check all breakpoints and external links.

**Deliverable:** production-ready implementation and QA report.

------------------------------------------------------------------------

## 10. Definition of done

The task is complete only when all applicable conditions below are
satisfied:

-   [ ] Existing Nocturne Studio visual identity is preserved.
-   [ ] No full rebuild or unnecessary framework migration was
    performed.
-   [ ] Hero has a clear hierarchy and no overlapping elements.
-   [ ] Projects has one clearly featured project and a consistent
    supporting grid.
-   [ ] Genuine assets replace placeholders wherever suitable assets
    exist.
-   [ ] About and Expertise communicate capability clearly and are easy
    to scan.
-   [ ] Experience has clear hierarchy and factual dates.
-   [ ] Education and Certifications use the correct genuine assets
    where available.
-   [ ] Navbar, Contact, and footer work across viewport sizes.
-   [ ] No horizontal overflow at tested widths.
-   [ ] Keyboard navigation and focus states work.
-   [ ] Modals can be opened, navigated, and closed accessibly.
-   [ ] Reduced-motion preference is respected globally.
-   [ ] No broken imports, missing assets, or console errors introduced.
-   [ ] Production build succeeds.
-   [ ] No invented metrics, links, credentials, or project claims were
    added.
-   [ ] A concise implementation and QA summary is provided.

------------------------------------------------------------------------

## 11. Final instructions to the AI coding agent

Treat this document as the design and implementation brief, not
permission to rewrite the project indiscriminately.

**Most important priorities:**

1.  Projects section: make it the strongest and most credible part of
    the portfolio.
2.  Hero section: improve focus and composition without losing its
    identity.
3.  Genuine assets: replace placeholders with the correct real assets.
4.  Responsive/accessibility: ensure the visual improvements work for
    all users.

Before making assumptions about project facts, image identity, dates,
metrics, or external URLs, inspect the existing repository. If the
correct information cannot be established from the code/assets, leave a
TODO and report exactly what needs owner confirmation.

At the end, provide: - Summary of implemented changes. - List of
modified and added files. - Build/lint/test results. - Responsive and
accessibility checks performed. - Remaining TODOs or owner questions.
