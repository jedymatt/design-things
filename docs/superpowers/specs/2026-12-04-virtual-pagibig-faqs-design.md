# Virtual Pag-IBIG demo: FAQs (short design)

Date: 2026-12-04. Status: approved by the user in conversation.

Builds on `2026-12-03-virtual-pagibig-demo-pages-design.md`. Fills the first gap that opened
"This part isn't in the demo": the header's FAQs.

## Intent

The demo should follow the real Virtual Pag-IBIG page by page. FAQs has a real page to follow
(reference: `~/Projects/pagibig-screenshots/shots/2026-12-04/08-faqs.png`).

## Goals

- FAQs is a demo page reached from the header, following the real page's content and layout.

## Non-goals

- The 22 service options: still "not in this demo" (a later piece of work).
- Contact us: stays on "not in this demo". The real one leaves Virtual Pag-IBIG for the agency's
  main site (`pagibigfund.gov.ph/branches.html`), outside what the concept redesigns (user's call).

## Anti-goals

- Anything that could pass for the real portal: the disclaimer and "Unofficial concept" label
  stay. No agency photo (the real FAQs panel has one; ours has none).
- Invented or paraphrased content: answers are the original's words (user's call), nothing added.

## Approaches

1. **An information page with a navy title band** (picked by the user from mockups): a full-width
   navy band with the title, as on the real FAQs page, then one column (about 45rem) of rows. No
   photo and no "All services": FAQs is not part of the guest template.
2. A plain content page like Create account (back link, dark title on white): shown as a mockup,
   not picked.
3. The guest split (questions left, photo right): built first, then rejected by the user; FAQs is
   not a guest page. A contact panel in place of the photo was also dropped: the footer's
   "Need help?" already shows the same hotline and email.
4. One long column of all 10 answers, as the original: rejected; a 5,000px wall of text works
   against "simpler than the original".

## Design

- Route `/virtual-pagibig/demo/faqs` (`demoPaths.faqs`), its own address so Back works.
- A full-width navy band (`bg-action`, `data-tone="inverse"`) holding the h1 "Frequently asked
  questions"; below it, the rows in one column up to 45rem wide.
- The 10 questions as rows of an `Accordion` component (`components/Accordion.tsx`): thin styled
  wrappers around Base UI's Accordion parts (Root, Item, Header + Trigger, Panel), passing Base UI's
  props through, per the user's rule that components use as much Base UI as possible. Several rows
  can be open (`multiple`); closed panels use `hiddenUntilFound`, so find in page opens them. Each
  question is an h2 under the page's h1. Rows slide open and closed with Base UI's
  `--accordion-panel-height` and `data-starting-style`/`data-ending-style`; reduced motion stops it.
  tw-animate-css was considered and rejected: its accordion keyframes don't read Base UI's variable.
- Content word for word from the real page (user's call). Only structure changes: lettered runs
  become bullets (options) or numbered steps (how-tos) with each step's details as a sub-list, long
  paragraphs split, question numbers and list joiners (";", "; and", "; or") dropped. Three slips on
  the real page are fixed: "(MID)Number" → "(MID) Number", answer 8's duplicated last step, and
  answer 9's dangling "; and".
- The Accordion is shown on the Components docs page.
- No contact panel: the footer's "Need help?" carries the hotline and email (user's call).
- The footer's "More" group repeats the header's links, so phones (where the header hides them)
  can reach FAQs.
- Header: FAQs → `demoPaths.faqs`. Contact us still → `demoPaths.notInDemo`.
- The FAQ content lives as data (`demo/faqs.ts`), like `services.ts`.

## Left to the builder

Exact wording within the original's meaning, the panel's styling within the design system,
and the disclosure marker.
