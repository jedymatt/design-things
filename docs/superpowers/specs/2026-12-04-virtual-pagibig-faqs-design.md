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
- Invented content: answers keep the original's meaning, nothing added.

## Approaches

1. **The demo's usual split** (picked): questions left, the stock photo right from 64rem, like every
   other demo page. A contact panel in place of the photo, as on the real page, was built and then
   dropped by the user: the footer's "Need help?" already shows the same hotline and email.
2. One long column of all 10 answers, as the original: rejected; a 5,000px wall of text works
   against "simpler than the original".

## Design

- Route `/virtual-pagibig/demo/faqs` (`demoPaths.faqs`), its own address so Back works.
- "← All services", then the h1 "Frequently asked questions".
- The 10 questions as native `<details>`/`<summary>` rows, all closed by default; questions in
  the original order, sentence case. Answers rewritten shorter in plain words; the three
  "create an account" answers (Loyalty Card Plus, online, OFWs) as short step lists.
- No contact panel: the footer's "Need help?" carries the hotline and email (user's call).
- The footer's "More" group repeats the header's links, so phones (where the header hides them)
  can reach FAQs.
- Header: FAQs → `demoPaths.faqs`. Contact us still → `demoPaths.notInDemo`.
- The FAQ content lives as data (`demo/faqs.ts`), like `services.ts`.

## Left to the builder

Exact wording within the original's meaning, the panel's styling within the design system,
and the disclosure marker.
