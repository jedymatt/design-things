# Virtual Pag-IBIG demo pages: design (short)

Date: 2026-12-03. Status: approved by the user in conversation.

Builds on `2026-12-03-virtual-pagibig-design-system-design.md` (tokens, type, components).

## Intent

The demo at `/virtual-pagibig/demo` is the redesigned site itself. It should follow the real
site's pages and flow from the reference screenshots (`~/Desktop/pagibigfundservices`), in the
new design system, so the redesign can be judged page by page against the original.

Today the demo is one phone-width mockup inside the desktop header and footer: a mix of
desktop and mobile design. The user wants it to follow the screenshots at laptop width and
to be **one responsive site**. A separate mobile demo page was proposed and rejected.

## Goals

- Every screen in the screenshots has a page, reached by clicking like the real site.
- Laptop (from 64rem) follows the screenshots' layout: content on the left, a picture panel
  on the right. Phones get one column and no picture panel.
- Simpler than the original: fewer words, visible labels, one path to each task.

## Non-goals

- Pages past the screenshots (the actual payment, loan and claim flows). Each of those
  options opens one "not in this demo" page instead.
- The original's large sitemap footer. The slim footer stays.

## Anti-goals

- Anything that could pass for the real portal: the disclaimer dialog and "Unofficial
  concept" label stay, and forms that ask for personal details or a password say on the
  page itself not to enter real ones. Nothing is sent anywhere.
- The agency's photos or logo in git.

## Approaches

1. **One responsive demo** (picked by the user): one set of pages that rearranges by width.
2. A separate mobile demo page (the same pages in a phone frame, or a second set of pages):
   rejected by the user; it splits one design into two things to keep in step.

## Design

Routes under `/virtual-pagibig/demo`, each its own address so the browser's Back works:

- **Home** (index): the eyebrow and title, the six services (Be a member, Pay online, Apply
  for and manage loans, View records, Update records, Claim Pag-IBIG savings), then Create
  account and Log in. The MP2 balance panel and MID field go: the real public home has neither.
- **Five service menus** (Be a member, Pay online, Apply for and manage loans, View records,
  Claim Pag-IBIG savings): "← All services", the title, and the options from the
  screenshots as a task list. Every option opens "not in this demo".
- **Update records**: the screenshot's form with visible labels (what to change, MID number,
  last, first and middle name, name extension, birthdate) and "Validate your record".
  Submitting shows "Demo only: nothing was sent."
- **Log in**: email, password, the three help links (forgot password, first time logging in,
  unlock account), and "No account yet? Create account".
- **Create account**: the three ways (Loyalty Card Plus, online, OFWs) as three cards,
  without the agency's photos.
- **Not in this demo**: says the step isn't part of the demo and links to the real Virtual
  Pag-IBIG. (FAQs and Contact us in the header opened it too until
  `2026-12-04-virtual-pagibig-faqs-contact-design.md` gave them their own destinations.)

Layout: from 64rem a two-column split, content left (about 26rem) and a picture panel right.
The panel shows a hero photo only if one is dropped in `assets/` locally (git-ignored, like
the logo); otherwise a plain navy panel. Below 64rem the panel is hidden. Create account uses
the full width for its three cards.

Links and buttons inside the demo change pages without a full reload. After a page change the
window returns to the top and focus moves to the new page's title, so screen reader users hear
where they are.

## Left to the builder

Icons, exact copy within the screenshots' meaning, route slugs, and how internal links are
detected.
