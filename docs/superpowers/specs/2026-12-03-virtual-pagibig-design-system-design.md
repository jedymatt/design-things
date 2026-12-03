# Virtual Pag-IBIG concept: design system

Date: 2026-12-03
Status: approved 2026-12-03

## Intent

An internal design exploration: can the public pages of Virtual Pag-IBIG
(https://www.pagibigfundservices.com/virtualpagibig/) be made clearly better than the
original? "Better" means **a UI that isn't bloated and a simpler UX**.

The people it is designed for are ordinary Pag-IBIG members (employees, the self-employed,
OFWs), many of them on a phone. The public pages come first; the logged-in portal comes
later, so the system has to stretch to forms, records and payments.

This document covers step 1 only: the design system (colour, type, tokens, a small set of
components) and a style guide page to review it. Page redesigns come after it.

Reference screenshots of today's site: `~/Desktop/pagibigfundservices/`.

## What is wrong today (from the screenshots)

- One real brand colour (navy, about `#1F3F7F`), plus a lighter blue for selected tiles,
  grey tiles, and bright yellow links on the navy footer.
- No consistent typeface: a generic sans, letter-spacing that changes per page, and
  "Click here" buttons that fall back to Times.
- Three button styles (navy, mid-blue, grey) with no rule for which is which.
- Services are tiles that expand into a second menu with a "< Back" button, so every task
  takes an extra step.
- The same stock hero photo on every page, and a footer of about 40 links that outweighs
  the page.

## Goals

- **One small system.** One accent, one button pair, one link style, five type sizes, one
  spacing scale, two radii. Nothing gets a variant unless a page needs it.
- **Direction A, "Civic navy"** (picked from three mockups): white and cool greys, today's
  navy, Hanken Grotesk. The yellow and red stay inside the logo.
- **Easy to read and use:** body text 16px or larger, text contrast 7:1 where possible and
  never under WCAG 2.2 AA, 44px touch targets, visible labels, a visible focus ring.
- **Phone first:** every component is designed at 360px wide, then widened.
- **Still recognisably Pag-IBIG,** so a member trusts it is the official site.
- **A style guide page** that shows every token and component state, plus one example
  screen that puts them together.

## Non-goals

- Redesigning the individual public pages (next step).
- Logged-in screens, dark mode, Filipino translations.
- Rewriting the footer's link directory (a content job, done with the pages).
- Real data or a back end.

## Anti-goals (fails even if it works)

- It grows: more variants, decorative photos, gradients, shadows, a second button style.
- It stops looking official: a member could mistake it for a third-party or a scam site.
- It adds steps: menus inside menus, "Back" buttons, accordions to reach a task.
- Small or low-contrast text, placeholder-only form labels.

## Constraints

- React 19 + TypeScript on Vite+, pnpm via mise (already set up in this repo).
- Styling with **Tailwind CSS v4** (the user's call).
- The real Pag-IBIG logo is the agency's asset: never redraw or imitate it. The file lives
  only on the user's machine (git-ignored, Claude's call). Without it, the logo slot shows a
  plain navy square plus the words "Virtual Pag-IBIG".
- **The repo is public** (github.com/jedymatt/design-things) and people may visit the site.
  Because the concept uses a real government agency's name and look (the user's call):
  - **A disclaimer dialog opens when someone visits** any Virtual Pag-IBIG page: this is not an
    actual government site, it is a hobby redesign concept, not affiliated with Pag-IBIG Fund,
    and nothing typed here is sent anywhere. It links to the real site and closes with one
    button ("I understand").
  - It comes back once per browser session (sessionStorage), so a shared link always shows it
    (Claude's call).
  - A small "Unofficial concept" label stays visible in the header on every page, so
    screenshots carry it too (Claude's call).
  - Forms in the concept never send data anywhere (Claude's call).
- The repo will hold other redesign concepts later, each with its own look.

## Approaches considered

1. **Plain CSS variables + CSS Modules.** No new dependency, tokens read like a spec and are
   easy to port, scoped per concept. Slower to build pages. (Claude's recommendation.)
2. **Tailwind CSS v4 with the default theme replaced by our tokens.** Fastest to build pages,
   only system values exist as utilities. One dependency, class-heavy markup, and the theme
   is global, which needs care when several concepts share the app.
3. **Storybook for the style guide.** Dropped: a second app to maintain for what one page in
   this app can show.

**Picked: 2, Tailwind v4** (the user's call). The global-theme problem is handled as below:
Tailwind's theme holds _semantic_ names (ink, action, surface…) that point at CSS variables,
and each concept sets those variables on its own root element.

## Design

### Structure

- `src/concepts/virtual-pagibig/`: everything for this concept (theme CSS, components,
  pages).
- Routing with React Router in declarative mode:
  - `/`: a plain index of concepts (one link for now).
  - `/virtual-pagibig/demo`: the redesigned site itself, in the Pag-IBIG header and footer,
    with the disclaimer. Its pages are navigable like the real site; more join later.
  - `/virtual-pagibig/design-system`, `/typography`, `/components`: the style guide, split
    into three docs pages in a plain layout (no Pag-IBIG chrome, no disclaimer).
  - `/virtual-pagibig` redirects to the demo.
- The Vite starter content (`App.tsx`, `App.css`, the hero and logo assets) is removed.

### Tailwind setup

- `tailwindcss` and `@tailwindcss/vite`, added to the Vite+ config alongside the React plugin.
- One global stylesheet imports Tailwind and declares the semantic theme with
  `@theme inline`, mapping each token to a CSS variable (`--color-ink: var(--ink)`).
- Tailwind's defaults are cleared for the namespaces we own, so off-system values don't
  exist as utilities: `--color-*`, `--font-*`, `--text-*`, `--radius-*`, `--shadow-*`
  (cleared and not redefined: no shadows in this system).
- Spacing keeps Tailwind's 4px multiplier. The allowed steps are listed below; the style
  guide shows only those.
- The concept's theme file sets every variable on a `.vp` root class, which the concept's
  layout puts on its outermost element.

### Colour

| Token                      | Value                 | Use                                                   | Contrast on white |
| -------------------------- | --------------------- | ----------------------------------------------------- | ----------------- |
| `ink`                      | `#14213D`             | text and headings                                     | about 16:1        |
| `ink-muted`                | `#4B5567`             | hints, meta, secondary lines                          | about 7.5:1       |
| `action`                   | `#1F3F7F`             | the primary button, links, focus ring, icons in tiles | about 10:1        |
| `action-hover`             | `#183265`             | hover and pressed state of `action`                   |                   |
| `tint`                     | `#EAF0F9`             | selected rows, icon tiles, info notices               |                   |
| `surface`                  | `#F4F6F9`             | panels and alternate sections                         |                   |
| `ground`                   | `#FFFFFF`             | the page                                              |                   |
| `line`                     | `#E3E7EE`             | dividers and hairlines (decorative)                   |                   |
| `line-strong`              | `#7A8598`             | input and checkbox borders (must be 3:1 or more)      | about 3.7:1       |
| `danger` / `danger-tint`   | `#B42318` / `#FDECEA` | errors                                                | about 6.6:1       |
| `success` / `success-tint` | `#1F7A4D` / `#E8F5EE` | confirmations                                         | about 5.3:1       |
| `warning` / `warning-tint` | `#8A5A00` / `#FFF4DB` | warnings                                              | about 5.9:1       |

Rules: the page is 90%+ neutral. `action` is the only accent. Status colours appear only in
notices and field errors. Brand yellow and red are not tokens. The ratios above were checked
(WCAG formula); every text colour stays at 4.5:1 or more on `surface` and `tint` too. The style
guide computes and prints the ratio next to each swatch.

### Type

Hanken Grotesk (variable), self-hosted via `@fontsource-variable/hanken-grotesk`, weights
400, 500 and 600 only. One family for everything.

| Token     | Phone | From 1024px | Weight                 | Use                               |
| --------- | ----- | ----------- | ---------------------- | --------------------------------- |
| `title`   | 30/36 | 40/48       | 600, tracking -0.02em  | one per page (h1)                 |
| `heading` | 24/30 | 28/36       | 600, tracking -0.015em | sections (h2)                     |
| `subhead` | 20/28 | 20/28       | 600                    | groups, card titles (h3)          |
| `body`    | 16/24 | 16/24       | 400 (500 for emphasis) | all reading text, inputs, buttons |
| `label`   | 14/20 | 14/20       | 500                    | field labels, hints, meta         |

Rules: sentence case everywhere (no all-caps headings), nothing under 14px, lines at most
about 65 characters, `tabular-nums` for amounts, MID numbers and dates.

### Spacing, radius, layout, motion

- Spacing steps (px): 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: `control` 8px (buttons, inputs, icon tiles), `panel` 12px (panels, notices).
- Layout: content max width 1120px; side gutter 16px on phones, 24px from 640px, 32px from
  1024px. Breakpoints: 640 and 1024.
- No shadows; separation comes from `surface`, `line` and space.
- Motion: colour and background transitions of 150ms only; none under
  `prefers-reduced-motion`.
- Focus: a 3px `action` outline with a 2px offset on every interactive element, shown on
  keyboard focus (`:focus-visible`).

### Components (only these)

- **Button.** Two variants: primary (filled `action`, white text) and secondary
  (`action` outline and text). 48px tall, 16px/500 label, full width when stacked on a phone.
  States: hover, pressed, focus, disabled. Renders as a link when given an `href`.
- **Link.** `action` colour, always underlined, same colour when visited.
- **TextField.** Visible label above, optional hint, error message under the field. 48px tall,
  16px text. An error sets `aria-invalid`, and the hint and error are tied to the input with
  `aria-describedby`.
- **Select.** The same field frame around a native `<select>` (it works best on phones).
- **TaskList / TaskRow.** The replacement for the expanding tiles: a flat list where each
  row is a link with an icon tile, a title, an optional one-line description and a chevron.
  At least 56px tall, the whole row is clickable.
- **Panel.** A `surface` block with the `panel` radius, for grouping (a balance, a how-to).
- **Notice.** Info, success, warning and error: an icon, a tinted background and text. No
  close button.
- **Header.** Logo slot and name on the left, the small "Unofficial concept" label beside the
  name, the one "Log in" button on the right. From
  1024px, up to three text links (Pag-IBIG Fund website, FAQs, Contact us) sit before the
  button. On phones there is no menu: those links live in the footer.
- **Footer.** Compact: contact (hotline, email, branch locator), a few link groups passed in
  as data, and a legal row. Navy ground with white text and underlined white links.
- **Dialog.** Built on the native `<dialog>` with `showModal()` (focus is trapped and Escape
  works). A `ground` panel with the `panel` radius, a title, body text and one or two buttons,
  over a dimmed page. Its first use is the disclaimer above; the logged-in portal will reuse it.
- **Icons:** Lucide (`lucide-react`), 20px, 1.75 stroke, `action` colour inside `tint` tiles.

### Style guide pages

Changed after approval, at the user's request: the guide is three docs pages (design system:
colour, spacing and radius; typography; components), and the example screen became the
demo's home page. Built from the components themselves:

1. Colour: every token as a swatch with its hex, its use, and its contrast ratio computed on
   the page.
2. Type: each size as a specimen with its numbers.
3. Spacing and radius.
4. Components, each with all its states shown side by side (focus and error shown statically).
5. An example screen at phone width: header, title, the two buttons, a task list, a panel
   with an amount, a text field with a hint, and a link. This is the mockup the user picked,
   rebuilt from the real components.

### Quality bar

- `pnpm check` (format, lint, types) passes.
- Light tests where the component has behaviour that could break: TextField's label, hint and
  error wiring; Button rendering as a link or a button; the disclaimer opening on a first
  visit, staying closed after "I understand" for the rest of the session.
- The style guide is checked by eye at 360, 768 and 1280 wide.

## Left to the builder

- Exact component props and file layout inside the concept folder.
- Which Lucide icon goes on which task.
- The test setup (Vitest via `vp test`, with Testing Library and jsdom).
- The copy on the example screen (keep it close to the mockup).
