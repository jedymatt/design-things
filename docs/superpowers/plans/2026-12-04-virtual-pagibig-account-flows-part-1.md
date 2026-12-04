# Account flows, part 1 (log in and trouble logging in) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build screens 1 to 6 of the account flows design in the Virtual Pag-IBIG demo: the
updated log in with its wrong-password state, Trouble logging in?, Reset / Unlock, Check your
email and Set your password.

**Architecture:** New pages under the existing `AuthLayout` route group, each with its own
address. A small React context mounted in `AuthLayout` carries the typed email and what was
"sent" between pages, in memory only. `DemoForm` gains an `onDemoSubmit` hook so pages can move
on (or show the wrong-password state) instead of its "nothing was sent" box. New shared parts
(`PasswordField`, `ChoiceCards`) wrap Base UI.

**Tech Stack:** React 19, React Router 7 (`react-router`), Tailwind 4, Base UI
(`@base-ui/react` field, radio-group, radio, fieldset), lucide-react, Vite+ test
(`vite-plus/test`, Testing Library, user-event).

**Spec:** `docs/superpowers/specs/2026-12-04-virtual-pagibig-account-flows-design.md` (Part 1,
"How the demo moves through a flow", "Copy"). Mockup:
`docs/superpowers/mockups/2026-12-04-account-flows.html`.

Branch: `account-flows` (stacked on `auth-layout`). Concept code:
`src/concepts/virtual-pagibig/` (paths below are relative to it unless they start with `src/`
or `docs/`).

## Global Constraints

- Copy is English, word for word as in the spec; no unconfirmed numbers (use the spec's Copy
  table: "After a few more wrong tries, your account locks for a while.", "It can take a few
  minutes to arrive.", "It only works for a limited time, so use it soon.").
- Nothing leaves the browser and nothing is written to storage; every form keeps DemoForm's
  "Demo only: use made-up details. Nothing you type here is sent anywhere." line.
- **Autofill stays off in the demo** (ruling below): every input keeps `autocomplete="off"`, every
  password field `autocomplete="new-password"`, as the existing test "keeps the browser from
  filling in real details" requires. Keep the spec's `type`, `inputmode`, `autocapitalize="off"`
  and `spellcheck={false}`.
- Every page is in the auth layout, has one h1, and gets the page-change focus rule for free from
  `useMoveToNewPage` (focus to the h1, scroll to top).
- Real links (`Link`, `Button href`) and real buttons only; components wrap Base UI.
- Column width `mx-auto max-w-[26rem]` for every Part 1 page (as `LogIn.tsx`).
- Help line text on Trouble logging in? uses `contact.hotline` / `contact.hotlineHref` from
  `site.ts`.
- Commands: tests `pnpm exec vp test run [file]`, types `pnpm exec tsc -b`, lint/format
  `pnpm exec vp check --fix`. Commit messages end with
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

**Ruling (planner):** the spec lists `autocomplete="username"` / `"one-time-code"`. That
contradicts the demo's standing rule and its test that the browser must not fill in real
details (a real saved password or a real texted code in a look-alike demo is the impersonation
risk the spec's anti-goals forbid). The anti-goal wins; Task 2 adds a one-line note to the spec.
Cost if wrong: phones won't offer saved emails or codes in the demo, a small loss of realism.

## Review Focus

1. A direct visit to Check your email or Set your password (no email typed earlier, or after a
   reload) must still read well: "to your email", an ordinary editable Email field.
2. A made-up email without "@" ("juan") typed on Reset must not produce a broken mask: Check your
   email falls back to "to your email".
3. Show / Hide must keep focus on its button and never change the password's `autocomplete`.
4. The resend countdown must stop when the page is left (no state update after unmount) and a
   second "Send it again" restarts it from 0:45.
5. Pressing Log in twice keeps one alert (not two) and focus lands on it each time.

Each line has its test in the owning task (Tasks 3, 3, 1, 3, 2).

---

### Task 1: PasswordField with Show / Hide

**Files:**

- Create: `components/PasswordField.tsx`
- Test: `components/PasswordField.test.tsx`

**Interfaces:**

- Consumes: `TextField` (`components/TextField.tsx`) props.
- Produces: `PasswordField(props: Omit<TextFieldProps, "type">): JSX.Element`. Export
  `TextFieldProps` from `TextField.tsx` for this. Renders the TextField with `type` toggling
  `"password"` / `"text"`, `autoComplete="new-password"` unless overridden, and a button inside
  the field's right edge (input gets right padding so text never runs under it).

- [ ] **Step 1: Write the failing tests** in `components/PasswordField.test.tsx`
      (render `<PasswordField label="Password" />` directly):
  - `hides the password until Show is pressed`: input `type` is `"password"`; click button named
    `"Show password"`; input `type` is `"text"`; a button named `"Hide password"` exists and its
    visible text is `"Hide"`; click it; `type` is `"password"` again.
  - `keeps focus on the button and autofill off while toggling`: after clicking
    `"Show password"`, `document.activeElement` is the button; input `autocomplete` is
    `"new-password"` in both states.
  - `keeps the label tied to the input`: `getByLabelText("Password")` is the input in both states.
- [ ] **Step 2: Run** `pnpm exec vp test run src/concepts/virtual-pagibig/components/PasswordField.test.tsx`
      Expected: FAIL (module not found).
- [ ] **Step 3: Implement** `PasswordField` per Interfaces. Visible text "Show" / "Hide";
      `aria-label` "Show password" / "Hide password"; `type="button"`; styled as a text button in
      `text-action font-medium text-label`, 36px tall, inside a `relative` wrapper.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: add a password field with show and hide`.

### Task 2: Log in update and the wrong-password state

**Files:**

- Modify: `demo/paths.ts`, `demo/DemoForm.tsx`, `demo/LogIn.tsx`
- Modify: `docs/superpowers/specs/2026-12-04-virtual-pagibig-account-flows-design.md` (one-line
  autofill note under Global goals' "Phone first" bullet: "In the demo autofill stays off; see the
  demo's 'keeps the browser from filling in real details' rule.")
- Test: `demo/forms.test.tsx` (update the log in tests)

**Interfaces:**

- Produces in `paths.ts`: `troubleLoggingIn: \`${home}/trouble-logging-in\``,
  `resetPassword: \`${home}/reset-password\``, `unlockAccount: \`${home}/unlock-account\``,
  `checkEmail: \`${home}/check-email\``, `setPassword: \`${home}/set-password\``.
- Produces in `DemoForm`: optional prop `onDemoSubmit?: (data: FormData) => void`. When given,
  DemoForm calls it on submit (button or Enter) and does **not** set its own sent notice; the
  status region stays empty. Without it, behaviour is unchanged.
- Consumes: `PasswordField` (Task 1).

- [ ] **Step 1: Update and add tests** in `demo/forms.test.tsx`:
  - Replace `links the log in help to the not-in-demo page and offers create account` with
    `links the log in help to the new help pages and offers create account`: link
    `"Forgot password?"` → `demoPaths.resetPassword`; link `"Get help"` →
    `demoPaths.troubleLoggingIn`; no link named `"First time logging in"` or `"Unlock my account"`;
    `"Create account"` in main → `demoPaths.createAccount`.
  - Replace `submits the log in with Enter and says nothing was sent` with
    `shows the wrong-password message on every log in, saying the demo checks nothing`: type
    `"test@example.com"` in Email, `"secret"` in Password, press Enter. `getByRole("alert")`
    text contains `"That email and password don't match."`, `"After a few more wrong tries, your
    account locks for a while."` and `"nothing was sent"`; the alert holds a link
    `"Reset your password"` → `demoPaths.resetPassword`; `document.activeElement` is the alert;
    Email still has `"test@example.com"`; Password value is `""` and `aria-invalid="true"`, and
    its description includes `"Check your password and try again. Passwords are
    case-sensitive."`; the h1 is still `"Log in"`.
  - `keeps one alert when Log in is pressed twice`: click `"Log in"` twice;
    `getAllByRole("alert")` has length 1 and has focus.
  - `says nothing was sent even for a made-up email like juan`: update to read the alert instead of
    the status region.
  - `gives the log in fields the phone keyboard they need`: Email has `type="email"`,
    `inputmode="email"`, `autocapitalize="off"`, `spellcheck="false"`.
  - `tabs from Email to Log in in visual order`: focus Email, then `userEvent.tab()` four times
    gives, in order: link `"Forgot password?"`, Password input, button `"Show password"`, button
    `"Log in"`.
  - `says what logging in is for under the title`: text `"See your savings, loans and
    contributions."` is present in main.
  - Keep `keeps the browser from filling in real details on %s` unchanged (it must still pass).
- [ ] **Step 2: Run** `pnpm exec vp test run src/concepts/virtual-pagibig/demo/forms.test.tsx`
      Expected: the new and updated log in tests FAIL; others pass.
- [ ] **Step 3: Implement** the paths, `onDemoSubmit` in DemoForm, and `LogIn`:
      muted line under the h1; Email per the test; `PasswordField` with the Forgot password? label
      action; "Trouble logging in? Get help"; the alert above the form (danger tone, `role="alert"`,
      `tabIndex={-1}`, focused after each submit) with the two sentences, the "Reset your password
      instead?" link and the line "Demo only: the demo doesn't check passwords, and nothing was
      sent."; Password cleared and given `error` "Check your password and try again. Passwords are
      case-sensitive." Use `Notice` if it can carry `role`/`tabIndex`/a ref (add pass-through props
      to `Notice` if needed), otherwise a local element with the same look.
- [ ] **Step 4: Run** the forms tests, then the whole suite `pnpm exec vp test run`.
      Expected: all PASS.
- [ ] **Step 5: Commit** `feat: show the wrong-password message on log in and link its help pages`
      (include the spec note).

### Task 3: Flow memory, Reset / Unlock and Check your email

**Files:**

- Create: `demo/accountFlow.tsx`, `demo/EmailRecovery.tsx`, `demo/CheckEmail.tsx`,
  `demo/ResendCountdown.tsx`
- Modify: `DemoLayout.tsx` (wrap `AuthLayout`'s `<Outlet />` in `AccountFlowProvider`),
  `src/App.tsx` (routes)
- Test: `demo/accountFlow.test.ts`, `demo/helpPages.test.tsx` (new file for Part 1 pages, same
  `renderDemo` helper and `beforeEach` as `forms.test.tsx`)

**Interfaces:**

- Produces in `accountFlow.tsx`:
  - `type Sent = "temporary-password" | "unlock-link"`
  - `AccountFlowProvider({ children })` and `useAccountFlow(): { email: string | null; sent:
    Sent | null; remember(email: string, sent: Sent): void }`.
  - `maskEmail(email: string): string | null`: first character, five `•`, then `@domain`;
    `null` when there is no `@`, nothing before it, or nothing after it.
- Produces pages: `EmailRecovery({ kind }: { kind: "reset" | "unlock" })` routed at
  `reset-password` (`kind="reset"`) and `unlock-account` (`kind="unlock"`); `CheckEmail` at
  `check-email`. All inside the `AuthLayout` route group in `src/App.tsx`.
- Produces `ResendCountdown({ seconds = 45 }: { seconds?: number })`.

- [ ] **Step 1: Write the failing tests.**
      `demo/accountFlow.test.ts`:
  - `masks an email to its first letter and domain`: `maskEmail("juan.delacruz@gmail.com")` is
    `"j•••••@gmail.com"`.
  - `gives up on an email it can't mask`: `maskEmail("juan")`, `maskEmail("@gmail.com")`,
    `maskEmail("juan@")`, `maskEmail("")` are all `null`.

  `demo/helpPages.test.tsx`:
  - `asks for the email and names what Reset will send`: at `demoPaths.resetPassword`, h1
    `"Reset your password"`, label `"Email address"`, button `"Email me a temporary password"`,
    link `"← Trouble logging in"` → `demoPaths.troubleLoggingIn`, link `"Back to log in"` →
    `demoPaths.logIn`, the demo line is present.
  - `asks for the email and names what Unlock will send`: at `demoPaths.unlockAccount`, h1
    `"Unlock your account"`, text `"We'll email you a link to unlock it."`, button
    `"Email me an unlock link"`.
  - `goes from Reset to Check your email with the email masked`: type
    `"juan.delacruz@gmail.com"`, submit; h1 is `"Check your email"` and has focus; main contains
    `"We sent a temporary password to j•••••@gmail.com."` and
    `"Demo only: nothing was emailed. This is what you'd see next."`; link
    `"I have it, set my password"` → `demoPaths.setPassword`.
  - `says an unlock link was sent after Unlock`: same from Unlock; main contains
    `"We sent an unlock link to j•••••@gmail.com."`; the primary is a link `"Back to log in"` →
    `demoPaths.logIn` and there is no `"I have it, set my password"`.
  - `falls back to "your email" for a direct visit or a made-up email` (Review Focus 1 and 2):
    render `demoPaths.checkEmail` directly → `"We sent a temporary password to your email."`;
    and via Reset with `"juan"` → same sentence.
  - `lists what to expect without promising times`: Check your email contains `"It can take a
    few minutes to arrive."`, `"Check your spam or promotions folder."` and `"It only works for a
    limited time, so use it soon."`.
  - `counts down before offering to send again` (fake timers, `vi.useFakeTimers({ shouldAdvanceTime: true })`):
    text `"Didn't get it? Send again in 0:45"`; advance 44s → `"0:01"`; advance 1s → a button
    `"Send it again"`; click it → status contains `"nothing was sent"` and the text shows `"0:45"`
    again (Review Focus 4).
  - `stops the countdown when the page is left` (Review Focus 4): spy on `console.error`, render
    Check your email, click `"Back to log in"`, advance 60s; `console.error` not called.
  - Extend the auth-layout `it.each` in `demo/demo.test.tsx` ("puts %s in the auth layout") with
    `demoPaths.resetPassword`, `demoPaths.unlockAccount`, `demoPaths.checkEmail`.

- [ ] **Step 2: Run** `pnpm exec vp test run src/concepts/virtual-pagibig/demo/accountFlow.test.ts src/concepts/virtual-pagibig/demo/helpPages.test.tsx src/concepts/virtual-pagibig/demo/demo.test.tsx`
      Expected: FAIL (modules and routes missing).
- [ ] **Step 3: Implement** per Interfaces and the spec's screens 4 and 5. `EmailRecovery` uses
      `DemoForm` with `notice="line"` and `onDemoSubmit` reading the `email` field, calling
      `remember(email, kind === "reset" ? "temporary-password" : "unlock-link")` and navigating to
      `checkEmail`. Check your email: envelope icon (lucide `Mail`, `aria-hidden`), centred h1, the
      demo line at the top in a quiet `<p>`, the sent sentence, the three bullets, the primary, then
      `ResendCountdown`, then "Back to log in" (for reset). `ResendCountdown` formats `m:ss`, clears
      its interval on unmount, and announces "Demo only: nothing was sent." in a `role="status"`
      after a resend.
- [ ] **Step 4: Run** the step 2 command, then `pnpm exec vp test run`. Expected: all PASS.
- [ ] **Step 5: Commit** `feat: add the reset, unlock and check your email pages`.

### Task 4: Trouble logging in?

**Files:**

- Create: `components/ChoiceCards.tsx`, `demo/TroubleLoggingIn.tsx`
- Modify: `src/App.tsx` (route `trouble-logging-in` in the auth group)
- Test: `components/ChoiceCards.test.tsx`, `demo/helpPages.test.tsx`

**Interfaces:**

- Produces `ChoiceCards<T extends string>({ legend, options, value, onValueChange }: { legend:
  string; options: { value: T; title: string; description: string }[]; value: T;
  onValueChange(value: T): void })`: Base UI `Fieldset.Root` + `Fieldset.Legend` (visually
  hidden) around a `RadioGroup` of `Radio.Root` cards; each card's accessible name is its title,
  its description is tied with `aria-describedby`. Selected card: action border and tint, per
  the mockup.

- [ ] **Step 1: Write the failing tests.**
      `components/ChoiceCards.test.tsx`:
  - `groups the cards under the legend as radios`: `getByRole("radiogroup")` exists (name from
    the legend `"What's happening?"`); three `radio`s named by their titles; the checked one
    matches `value`.
  - `moves the choice with the arrow keys`: focus the checked radio, press `ArrowDown`;
    `onValueChange` called with the next value.

  `demo/helpPages.test.tsx`:
  - `offers three ways back in, forgot password chosen first`: at `demoPaths.troubleLoggingIn`,
    h1 `"Trouble logging in?"`, text `"Choose what's happening and we'll help you get back in."`,
    radios `"I forgot my password"` (checked), `"I have a temporary password"`,
    `"My account is locked"`, each with its description from the spec; link
    `"← Back to log in"` → `demoPaths.logIn`.
  - `continues to the page for each choice` (`it.each`): `"I forgot my password"` →
    h1 `"Reset your password"`; `"I have a temporary password"` → h1 `"Set your password"`
    (route may 404 to not-in-demo until Task 5; write the expectation for the h1 and let it fail
    until Task 5 lands, or mark it `it.todo` here and enable it in Task 5); `"My account is
    locked"` → h1 `"Unlock your account"`.
  - `offers the hotline if the email is lost`: main has
    `"Can't open your email anymore? Call (02) 8724-4244 and we'll help you change it."` with a
    link named `"(02) 8724-4244"` → `"tel:+63287244244"`.
  - Add `demoPaths.troubleLoggingIn` to the auth-layout `it.each` in `demo/demo.test.tsx`.

- [ ] **Step 2: Run** `pnpm exec vp test run src/concepts/virtual-pagibig/components/ChoiceCards.test.tsx src/concepts/virtual-pagibig/demo/helpPages.test.tsx`
      Expected: FAIL.
- [ ] **Step 3: Implement** `ChoiceCards` and the page. The page's Continue is a submit button in
      a plain form (no fields are sent; no DemoForm line needed since nothing is typed) that
      navigates by choice: forgot → `resetPassword`, temporary → `setPassword`, locked →
      `unlockAccount`.
- [ ] **Step 4: Run** step 2's command, then the whole suite. Expected: PASS (bar the temporary
      password case if left as `it.todo`).
- [ ] **Step 5: Commit** `feat: add the trouble logging in page`.

### Task 5: Set your password

**Files:**

- Create: `demo/SetPassword.tsx`, `demo/passwordRules.ts`
- Modify: `src/App.tsx` (route `set-password` in the auth group)
- Test: `demo/passwordRules.test.ts`, `demo/helpPages.test.tsx`

**Interfaces:**

- Consumes: `useAccountFlow` (Task 3), `PasswordField` (Task 1), `DemoForm.onDemoSubmit`
  (Task 2).
- Produces `passwordRules: { id: "length" | "upper" | "lower" | "number"; label: string; met(v:
  string): boolean }[]` with labels, in order: "8 or more characters", "A capital letter",
  "A small letter", "A number".

- [ ] **Step 1: Write the failing tests.**
      `demo/passwordRules.test.ts`:
  - `checks each rule on its own`: for `"Abcdefg1"` all four `met` are true; for `"abc"` only
    `lower`; for `"ABCDEFGH"` `length` and `upper`; for `"12345678"` `length` and `number`.

  `demo/helpPages.test.tsx`:
  - `explains the temporary password and asks for a new one`: at `demoPaths.setPassword`, h1
    `"Set your password"`, text `"Use the temporary password from your email, then choose your
    own. You'll use it every time you log in."`, labels `"Email address"`, `"Temporary password"`
    (description `"From the email we sent you"`), `"New password"`; no label matching
    `/confirm/i`; button `"Set password and log in"`; the demo line is present.
  - `ticks each password rule as it's typed`: type `"Abc"` in New password; the list items
    `"A capital letter"` and `"A small letter"` include the text `"done"`, the other two don't;
    type `"defg1"` more; all four include `"done"`. The New password input's
    `aria-describedby` includes the list's id.
  - `fills in the email from Reset and locks it`: go Reset → type `"juan.delacruz@gmail.com"` →
    submit → click `"I have it, set my password"`; Email has that value and is `readOnly`.
  - `leaves the email editable on a direct visit` (Review Focus 1): render
    `demoPaths.setPassword`; Email value `""`, not `readOnly`.
  - `ends at the not-in-demo page`: submit → h1 is the not-in-demo title
    `"This part isn’t in the demo"`.
  - Enable the temporary-password case from Task 4 if it was left as `it.todo`.
  - Add `demoPaths.setPassword` to the auth-layout `it.each`.

- [ ] **Step 2: Run** `pnpm exec vp test run src/concepts/virtual-pagibig/demo/passwordRules.test.ts src/concepts/virtual-pagibig/demo/helpPages.test.tsx`
      Expected: FAIL.
- [ ] **Step 3: Implement** `passwordRules` and the page per the spec's screen 6. Met items show
      a filled success check and carry visually hidden text ", done"; unmet show an empty circle.
      The list is the New password field's description (give the list an id and pass
      `aria-describedby`; confirm Base UI's Field keeps it, the test will tell).
- [ ] **Step 4: Run** step 2's command, then the whole suite, `pnpm exec tsc -b` and
      `pnpm exec vp check --fix`. Expected: all PASS, no type or lint errors.
- [ ] **Step 5: Commit** `feat: add the set your password page`.
