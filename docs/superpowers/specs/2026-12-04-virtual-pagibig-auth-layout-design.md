# Virtual Pag-IBIG demo: auth layout (short design)

Date: 2026-12-04. Status: approved by the user in conversation (picked option A from HTML
mockups).

Builds on `2026-12-03-virtual-pagibig-demo-pages-design.md`.

## Intent

The user found the log in page crowded and felt auth pages should not share the home/guest
layout. Log in and Create account are tasks with one goal; the guest chrome (header links, Log in
button, big navy footer, photo) competes with the form.

## Goals

- Log in and Create account use their own layout: a focused shell with the content centred.
- The log in page itself is decluttered.

## Non-goals

- Other pages (home, services, update records, FAQs, not-in-demo) keep the guest layout.
- Update records keeps its yellow "Demo only" box.

## Anti-goals

- Anything that could pass for the real portal: the "Unofficial concept" label, the disclaimer
  dialog and the "Unofficial hobby concept. Not connected to Pag-IBIG Fund." line stay on auth
  pages.
- Losing the way to help: people stuck at log in still see the hotline and email.

## Approaches

1. **A · Focused, centred** (picked): header with only the logo (links home) and the unofficial
   label; content centred in a narrow column (wider for Create account's three cards); a slim
   footer with the help contacts and the unofficial line.
2. B · Focused, keep the guest photo beside the content: not picked. The photo adds nothing to a
   task page, and Create account's cards had to stack beside it.
3. C · White card on a navy ground: not picked.

## Decided

- **Header:** logo and "Unofficial concept" only. No site links, no Log in button.
- **Footer:** one slim band on white: "Need help?" with the hotline and email, and the unofficial
  line. No photo credit (no photo on these pages).
- **Log in:** no "All services" link (the logo goes home). Title centred, with a quiet centred
  line under it in place of the yellow box: "Demo only: use made-up details. Nothing you type here
  is sent anywhere." Email, then Password with "Forgot password?" beside its label, then a
  full-width Log in button. One quieter line under it: "Trouble logging in? First time logging in ·
  Unlock my account". Then "No account yet? Create account", centred. Column about 26rem.
- **Create account:** no "All services" link. Title and "Choose how to start." centred, the three
  cards side by side from 64rem, "Already have an account? Log in" centred. Column about 60rem.
- After a page change into or out of the auth layout, focus still moves to the new title and the
  page scrolls to the top, as everywhere else in the demo.

## Left to the builder

- How the two layouts share the app root (the disclaimer, theme and page-change focus belong to
  both).
- Exact spacing, following the mockup (`auth-layouts.html`, option A).
