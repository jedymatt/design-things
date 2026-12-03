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

1. **Split with a contact panel** (picked): questions left, contact panel right from 64rem, as on
   the real page; below the questions on phones.
2. One long column of all 10 answers, as the original: rejected; a 5,000px wall of text works
   against "simpler than the original".

## Design

- Route `/virtual-pagibig/demo/faqs` (`demoPaths.faqs`), its own address so Back works.
- "← All services", then the h1 "Frequently asked questions".
- The 10 questions as native `<details>`/`<summary>` rows, all closed by default; questions in
  the original order, sentence case. Answers rewritten shorter in plain words; the three
  "create an account" answers (Loyalty Card Plus, online, OFWs) as short step lists.
- Contact panel: "Questions? Contact us 24/7", the hotline (`tel:` link) and email (`mailto:`)
  from `site.ts` `contact`, on a navy panel in place of the photo. The real panel's "chat on
  pagibigfund.gov.ph" is dropped: it leaves `/virtual-pagibig` (user's call).
- Header: FAQs → `demoPaths.faqs`. Contact us still → `demoPaths.notInDemo`.
- The FAQ content lives as data (`demo/faqs.ts`), like `services.ts`.

## Left to the builder

Exact wording within the original's meaning, the panel's styling within the design system,
and the disclosure marker.
