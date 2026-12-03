# Virtual Pag-IBIG demo: FAQs and Contact us (short design)

Date: 2026-12-04. Status: approved by the user in conversation.

Builds on `2026-12-03-virtual-pagibig-demo-pages-design.md`. Fills the first two gaps that
opened "This part isn't in the demo": the header's FAQs and Contact us.

## Intent

The demo should follow the real Virtual Pag-IBIG page by page. FAQs has a real page to follow
(reference: `~/Projects/pagibig-screenshots/shots/2026-12-04/08-faqs.png`); Contact us on the real
site is a plain link to the agency's branches page.

## Goals

- FAQs is a demo page reached from the header, following the real page's content and layout.
- Contact us goes where the real one goes.

## Non-goals

- The 22 service options: still "not in this demo" (a later piece of work).
- A demo-built contact page: the real site has none.

## Anti-goals

- Anything that could pass for the real portal: the disclaimer and "Unofficial concept" label
  stay. No agency photo (the real FAQs panel has one; ours has none).
- Invented content: answers keep the original's meaning, nothing added.

## Approaches

FAQs layout:

1. **Split with a contact panel** (picked): questions left, contact panel right from 64rem, as on
   the real page; below the questions on phones.
2. One long column of all 10 answers, as the original: rejected; a 5,000px wall of text works
   against "simpler than the original".

Contact us:

1. **External link to `https://www.pagibigfund.gov.ph/branches.html`** (picked): what the real
   site does, and how "Pag-IBIG Fund website" already works.
2. A demo contact page: nothing on the real site to follow.
3. Link to the FAQs contact panel: hides where contact lives.

## Design

- Route `/virtual-pagibig/demo/faqs` (`demoPaths.faqs`), its own address so Back works.
- "← All services", then the h1 "Frequently asked questions".
- The 10 questions as native `<details>`/`<summary>` rows, all closed by default; questions in
  the original order, sentence case. Answers rewritten shorter in plain words; the three
  "create an account" answers (Loyalty Card Plus, online, OFWs) as short step lists.
- Contact panel: "Questions? Contact us 24/7", the hotline (`tel:` link) and email (`mailto:`)
  from `site.ts` `contact`, and "Chat with us on the Pag-IBIG Fund website" linking to
  `https://www.pagibigfund.gov.ph/`. Navy panel in place of the photo.
- Header: FAQs → `demoPaths.faqs`; Contact us → the branches page.
- The FAQ content lives as data (`demo/faqs.ts`), like `services.ts`.

## Left to the builder

Exact wording within the original's meaning, the panel's styling within the design system,
and the disclosure marker.
