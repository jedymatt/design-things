# Virtual Pag-IBIG demo: account flows (design)

Date: 2026-12-04. Status: the mockup was approved by the user in conversation ("i'm happy");
this document writes it down for building. A builder check was run; its one open question (how
the wrong-password state is reached) was answered by the user, and the rest are settled below
as marked calls.

Builds on `2026-12-04-virtual-pagibig-auth-layout-design.md` (the focused auth layout, branch
`auth-layout`) and `2026-12-03-virtual-pagibig-demo-pages-design.md`.

Mockup: `docs/superpowers/mockups/2026-12-04-account-flows.html` (open it in a browser; the
Phone / Desktop switch is top right). Where this document and the mockup disagree, this
document wins.

## Intent

The user had the real site's log in, help and create account pages reviewed (25 screens, a
heuristic review by five reviewers plus five Codex passes and a keyboard test on the real site,
in `~/Projects/pagibig-screenshots/shots/2026-12-04/auth/review.html`). The real pages score 4/10:
two flows can't be started by keyboard, the three help pages repeat one email form with different
words and no confirmation, and what to prepare for sign-up is hidden in 16 image slides.

The demo should show what those flows look like done well, so the redesign can be judged task by
task against the original: log in, get back in when stuck, and start an account.

## Decisions the user made (they shape everything below)

- **The "For security reasons" pop-up goes.** Log In opens the log in page directly.
- **Phones first.** Members abroad and older members are likely on a phone.
- **Copy stays in English** in the demo and the wireframes. (The review's suggestions are written
  for plain Taglish; the user chose not to rewrite the demo.)
- **Codex's ratings** are the review's baseline (4/10).

## Goals

- One calm screen per task: one goal, one primary button that names its result, secondary routes
  as quiet links under it. No Cancel beside a primary button.
- Every field has a visible label; hints sit under the label and never vanish while typing.
- Every send is followed by a confirmation that says where it went and what happens next.
- Phone first: the right keyboard per field (`type`, `inputmode`, `autocomplete`), the primary
  button reachable above the phone keyboard on long forms, nothing important inside an image.
  In the demo autofill stays off; see the demo's "keeps the browser from filling in real details"
  rule.
- Keyboard first: real links and buttons only; Tab order follows the visual order; the concept's
  3px focus ring everywhere.
- Help (hotline and email) on every page, as the auth layout's slim footer already does.

## Non-goals

- Taglish copy (see decisions).
- Steps 3 to 6 of sign-up (email and password, upload IDs, selfie, wait for the SMS): screen 10's
  Continue leads to "not in this demo". The progress bar still names all six steps.
- The Loyalty Card Plus and OFW paths past their checklist: they share screens 9 and 10 with the
  online path, apart from the title line naming the path.
- Real validation, real sending, accounts, sessions.

## Anti-goals

- **Anything that could pass for the real portal.** The "Unofficial concept" label, the disclaimer
  dialog and the slim footer's unofficial line stay. Every form keeps DemoForm's "Demo only: use
  made-up details. Nothing you type here is sent anywhere." line, and every submit still says
  nothing was sent.
- **Promising rules nobody has confirmed.** The mockup highlights guesses ("2 more tries",
  "24 hours", "5 minutes", "15 minutes", "2 valid IDs", "a few working days", overseas numbers).
  The demo must not state those as facts: use wording that is true whatever the rule is (see
  Copy). They are listed under "Facts to confirm".
- Photos on task pages. The auth layout already has none.

## Approaches

1. **Build the mockup's ten screens as demo pages, in two parts** (picked: the user approved the
   mockup, and the two-part order was proposed with it). Part 1: log in and trouble logging in
   (screens 1 to 6). Part 2: create account (screens 7 to 10).
2. Update only the two built pages (log in, create account) and leave help and sign-up as "not in
   this demo": rejected, because most of the review's major findings live in the help pages and
   the sign-up steps, which the demo would then not answer.
3. One long page per flow with all steps stacked: rejected; it fights "one goal per screen" and
   the browser's Back button.

## Screens

All screens use the auth layout (logo-only header, centred column, slim footer). Column widths
follow the built pages: about 26rem for log in and help, about 40rem for checklist and form
steps, about 60rem for the create account chooser. Each screen has its own address so Back
works and the page-change focus rule from the auth layout design applies (focus moves to the new
title, scroll to top).

### Part 1: log in and trouble logging in

1. **Log in** (update `LogIn.tsx`).
   - Title "Log in", then a muted line "See your savings, loans and contributions.", then the
     demo line.
   - Email address: `type="email"`, `inputmode="email"`, `autocomplete="username"`,
     `autocapitalize="off"`, `spellcheck={false}`.
   - Password with a Show / Hide button inside the field; "Forgot password?" beside the label.
   - Primary "Log in".
   - One line: "Trouble logging in? Get help" (replaces "First time logging in · Unlock my
     account").
   - Divider, then "No account yet? Create account".
2. **Log in, wrong password** (a state of screen 1, not a page). An alert above the form: "That
   email and password don't match." plus a sentence that the account locks after too many wrong
   tries and a "Reset your password" link. The email stays filled in; the password is cleared and
   marked invalid with "Check your password and try again. Passwords are case-sensitive."
3. **Trouble logging in?** (new). "← Back to log in", title, "Choose what's happening and we'll
   help you get back in.", then three radio cards (one fieldset, legend "What's happening?"):
   - I forgot my password · We'll email you a temporary password.
   - I have a temporary password · Set your own password to finish setting up your account.
   - My account is locked · This happens after too many wrong tries. We'll email you how to
     unlock it.

   "Continue" goes to screen 4 (forgot), screen 6 (temporary password) or the unlock form
   (locked). Under it, a tint note: "Can't open your email anymore? Call (02) 8724-4244 and we'll
   help you change it." (hotline from `site.ts`).

4. **Reset your password** (new). "← Trouble logging in", title, "Enter the email you use to log
   in. We'll send a temporary password to it.", Email address, primary "Email me a temporary
   password", then "Remembered it? Back to log in". **Unlock my account** is the same page shape:
   title "Unlock your account", "We'll email you a link to unlock it.", button "Email me an unlock
   link". Both lead to screen 5.
5. **Check your email** (new). An envelope icon, title, "We sent [a temporary password / an unlock
   link] to <masked email>." The masked email is the one typed on screen 4, held in memory only
   (first letter, five dots, the domain); with nothing typed (a direct visit), say "to your email"
   instead. Three bullets: it can take a few minutes; check spam or promotions; how long it lasts
   (see Copy). Primary "I have it, set my password" (temporary password) or "Back to log in"
   (unlock). "Didn't get it? Send again in 0:45": a countdown, then a "Send it again" button
   (which, in the demo, only restarts the countdown and says nothing was sent).
6. **Set your password** (new). Title, "Use the temporary password from your email, then choose
   your own. You'll use it every time you log in." Email address (read-only when known from
   screen 4, otherwise an ordinary field), Temporary password (hint "From the email we sent you",
   `autocomplete="one-time-code"`), New password with Show / Hide and a live checklist under it
   (8 or more characters, a capital letter, a small letter, a number; each ticks as it's met, and
   the list is the field's description). No Confirm field. Primary "Set password and log in"
   leads to "not in this demo" (my call: the logged-in area isn't part of the demo).

"Forgot password?" on screen 1 goes straight to screen 4 (my call: someone who knows they forgot
shouldn't have to choose again). "Get help" goes to screen 3.

### Part 2: create account

7. **Create your account** (update `CreateAccount.tsx`). Title, "Choose the way that fits you.",
   then a tint note: "All three ways need your 12-digit Pag-IBIG MID number. Don't know it?"
   (the link goes to "not in this demo"). Three cards (one column on phones, three from 64rem),
   each with a heading saying who it's for, a one-line "how", a "You'll need" list, a line on what
   happens after, and a real button. No times and no "Fastest" badge (my call: both are unconfirmed
   timing claims). The after line says only what follows from the requirements: card "No ID photos
   or selfie needed."; online and OFW "Pag-IBIG checks your IDs, then texts you when you're in."
   - **I have a Loyalty Card Plus** · Use the card to prove it's you · your
     Loyalty Card Plus; a mobile number that gets texts; an email address · "Start with my card".
   - **I don't have the card** · Prove it's you with your IDs and a selfie · valid IDs; a selfie
     holding your IDs; a mobile number and an email · "Start online".
   - **I work overseas (OFW)** · The same as online, from abroad · the same as "I don't have the
     card"; your country of work; a mobile number that can get texts · "Start as an OFW".

   Buttons align at the bottom of the cards from 64rem. "Already have an account? Log in".

8. **Have these ready** (new, one per path). "← Ways to create an account", the path's name as an
   eyebrow, title "Have these ready", a line that progress is saved on this device. A checklist of
   real text with optional checkboxes (ticking doesn't gate anything):
   - Your Pag-IBIG MID number · 12 digits, starts with 1 · Find my MID.
   - A mobile number that gets texts · We'll text you a 6-digit code.
   - An email address you can open now.
   - (online and OFW) Valid IDs · Clear photos with all four corners showing · a disclosure "See
     the accepted IDs" listing them.
   - (online and OFW) A selfie holding your IDs.
   - (card) Your Loyalty Card Plus · the last 4 digits on the back.

   A tint note names the path's steps; primary "I have these, start".

   The steps differ by path (from the real site's FAQs, as noted in the review's alternative 6),
   and the progress bar on screens 9 and 10 follows the path:
   - **Card, 5 steps:** your details · verify your phone · email and password · check your email ·
     set your password.
   - **Online and OFW, 6 steps:** your details · verify your phone · email and password · upload IDs
     · selfie · wait for the SMS that says you're in.

9. **Step 1 of 6: Your details** (new; "of 5" on the card path). A progress bar, one segment per
   step, with "Step 1 of 6: Your
   details" and "Next: verify your phone" (the bar is decorative; the text is what's announced).
   Title "Your details", "Type them exactly as they are on your Pag-IBIG record." Fields:
   Pag-IBIG MID number (hint "12 digits. Spaces and dashes are fine.", `inputmode="numeric"`);
   Last name, First name, Middle name (optional), Suffix (optional, hint "Like Jr., Sr. or III");
   two columns from 40rem. Date of birth as a fieldset of Month (select), Day, Year with their own
   labels and `bday-*` autocomplete. Philippine mobile number with a fixed "+63" prefix, the
   placeholder "917 123 4567" and the hint "We'll text a 6-digit code to it." Primary "Continue",
   sticky at the bottom of the screen below 40rem so it stays above the phone keyboard.
10. **Step 2 of 6: Verify your phone** (new). Progress at 2 of 6. Title "Enter the code we texted
    you", "We sent a 6-digit code to +63 917 ••• 4567." (masked from screen 9, or "to your phone"
    without it). One 6-digit code field (`inputmode="numeric"`, `autocomplete="one-time-code"`).
    A success-tint note: "Your details are saved. It's safe to switch to your messages app and
    come back." Primary "Verify and continue" (sticky like screen 9), then the resend countdown
    and "Wrong number? Change it" (back to screen 9 with its values kept).

## How the demo moves through a flow

Submitting a form on screens 3, 4, 6, 8, 9 and 10 goes to the next screen, which says at the top
that nothing was sent (for example: "Demo only: nothing was emailed. This is what you'd see
next."). Screen 6 and screen 10 lead to "not in this demo".

Screen 1's Log in stays on the page and always shows the wrong-password state (screen 2), with a
line saying the demo doesn't check passwords and nothing was sent (decided by the user: simple,
nothing hidden). This replaces DemoForm's "Demo only: nothing was sent." box on the log in page
only. Focus moves to the alert, which is announced.

Values typed along a flow (the email on screen 4, the details on screen 9) live in memory for the
flow so later screens can show them masked and "Wrong number? Change it" can return to filled
fields. Nothing is written to storage and nothing leaves the browser.

## Copy

Unconfirmed facts are worded so they are true whatever the rule is:

| Mockup (guess)                                  | Demo copy                                                        |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| You have 2 more tries before your account locks | After a few more wrong tries, your account locks for a while.    |
| It can take up to 5 minutes                     | It can take a few minutes to arrive.                             |
| The temporary password works for 24 hours       | It only works for a limited time, so use it soon.                |
| About 5 / 15 minutes                            | (left out of the cards and checklist)                            |
| a few working days for review                   | then Pag-IBIG checks your IDs and texts you when you're in.      |
| 2 valid IDs                                     | Valid IDs (the accepted list names the rule once it's confirmed) |
| a mobile number that gets texts abroad          | a mobile number that can get texts                               |

## Facts to confirm (before any real copy promises them)

How many wrong tries lock an account, and for how long; how long the temporary password lasts;
typical email delivery time; two IDs or a passport alone; the exact accepted ID list (the slide
lists 21); whether an overseas number can receive the code; where the Loyalty Card path sends its
PIN; how long ID review takes; the real password rules.

## Left to the builder

- Route names and how the flow's memory is shared between screens (context, router state, a small
  store), as long as Back and direct visits work.
- Whether the radio cards, checklist, progress bar, code field and resend countdown become shared
  components on Base UI parts (the concept's components wrap Base UI) or stay local to the demo.
- Exact spacing, following the mockup and the existing auth pages.
- Tests: follow the demo's existing pattern (Testing Library, TDD), covering at least the page
  change focus on each new page, Tab order on log in, each Continue's destination, the masked
  email and phone, the live password checklist, and that no form sends anything.
