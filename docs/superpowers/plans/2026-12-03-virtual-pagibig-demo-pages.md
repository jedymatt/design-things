# Virtual Pag-IBIG demo pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the demo into the real site's pages from the screenshots (home, five service menus, update records, log in, create account, not in this demo), one responsive site with the screenshots' layout from 64rem.

**Architecture:** Each page is a route under `/virtual-pagibig/demo` inside the existing `DemoLayout`. Internal links go through one `Anchor` component that hands `/` paths to React Router. Pages share a `DemoSplit` layout (content left, picture panel right from 64rem). Service menus are data in `demo/services.ts`, rendered by one `ServiceMenu` page.

**Tech Stack:** React 19, React Router 8 (declarative), Tailwind CSS 4 with `cn`, lucide-react, Vitest via `vp test` with Testing Library and user-event.

**Spec:** `docs/superpowers/specs/2026-12-03-virtual-pagibig-demo-pages-design.md` (builds on `2026-12-03-virtual-pagibig-design-system-design.md`).

## Global Constraints

- Classes stay inline in the JSX, joined with `cn` from `src/concepts/virtual-pagibig/lib/cn.ts`. No class strings in variables or lookup tables; share styles with a component.
- The disclaimer dialog and the header's "Unofficial concept" label stay on every demo page.
- Forms send nothing: `preventDefault` on submit, no `fetch`, no `action`.
- Forms that ask for personal details or a password say on the page: "Use made-up details. Nothing you type here is sent anywhere." Every field has `autoComplete="off"`.
- No agency photo or logo in git. `src/concepts/virtual-pagibig/assets/hero.*` is git-ignored, like `logo.*`.
- One responsive site: no separate mobile page. The picture panel shows from 64rem (`lg`) only.
- Copy follows the screenshots' meaning in plain sentence case; nothing is invented beyond it.
- Test command: `pnpm exec vp test`. Checks: `pnpm check`.

## Review Focus

1. A protocol-relative href (`//example.com`) must stay a plain external link, never a router path. Pinned in Task 1.
2. FAQs and Contact us share one href (not in this demo): both must render without React key clashes. Pinned in Task 2.
3. An unknown demo address (`/virtual-pagibig/demo/nope`) must show "not in this demo", not a blank page. Pinned in Task 2.
4. Pressing Enter in a form field submits like the button: it shows "nothing was sent" and never reloads or navigates. Pinned in Task 3.
5. The browser must not autofill a real email or password into the demo log in (`autoComplete="off"`). Pinned in Task 3.

---

### Task 1: Router-aware links

**Files:**

- Create: `src/concepts/virtual-pagibig/components/Anchor.tsx`, `components/Anchor.test.tsx`
- Modify: `components/Button.tsx` (ButtonElement's link branch), `components/Link.tsx`, `components/TaskList.tsx`, `components/Header.tsx` (logo link)
- Modify tests that render internal hrefs outside a router: `components/Button.test.tsx`, `components/TaskList.test.tsx`, `components/Header.test.tsx` (wrap in `<MemoryRouter>`)

**Interfaces:**

- Produces: `Anchor(props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })`. A path starting with a single `/` renders React Router's `Link` (`to={href}`); anything else (`https:`, `//host`, `#hash`, `mailto:`, `tel:`) renders a plain `<a>`.

- [ ] **Step 1: Write the failing tests** in `Anchor.test.tsx`:
  - `"changes page inside the app for a path"`: in `MemoryRouter` with routes `/` → `<Anchor href="/next">Next</Anchor>` and `/next` → `<p>Next page</p>`; click with user-event; expect `screen.getByText("Next page")`.
  - `"renders a plain link for external, protocol-relative, hash, mail and phone hrefs"`: for each of `"https://example.com"`, `"//example.com"`, `"#top"`, `"mailto:a@example.com"`, `"tel:+63287244244"`, render `<Anchor href={href}>x</Anchor>` with no router (a router link would throw) and expect the link's `href` attribute to equal it.
- [ ] **Step 2: Run** `pnpm exec vp test src/concepts/virtual-pagibig/components/Anchor.test.tsx`. Expected: FAIL, cannot resolve `./Anchor.tsx`.
- [ ] **Step 3: Implement `Anchor`**, then use it for every `<a>` in Button's `ButtonElement`, Link, TaskRow and the Header logo. Wrap the component tests that pass `/` hrefs in `MemoryRouter`.
- [ ] **Step 4: Run** `pnpm exec vp test` and `pnpm check`. Expected: all pass.
- [ ] **Step 5: Commit** `Route internal links through React Router`.

### Task 2: Demo routes, home, service menus and "not in this demo"

**Files:**

- Create in `src/concepts/virtual-pagibig/demo/`: `paths.ts`, `services.ts`, `DemoSplit.tsx`, `HeroPanel.tsx`, `BackToServices.tsx`, `ServiceMenu.tsx`, `NotInDemo.tsx`, `demo.test.tsx`
- Modify: `demo/Home.tsx` (rewrite), `src/App.tsx` (demo routes), `site.ts`, `DemoLayout.tsx`, `docs/docsPages.ts` (demo path from `demoPaths.home`), `components/TaskList.tsx` (optional icon, optional `label`), `components/Header.tsx` (key links by label), `.gitignore`

**Interfaces:**

- Consumes: `Anchor` (Task 1).
- Produces:
  - `demoPaths = { home: "/virtual-pagibig/demo", logIn: home + "/log-in", createAccount: home + "/create-account", updateRecords: home + "/update-records", notInDemo: home + "/not-in-demo" }` in `paths.ts`.
  - In `services.ts`: `type ServiceSlug = "be-a-member" | "pay-online" | "loans" | "view-records" | "claim-savings"`, `type Service = { slug: ServiceSlug; title: string; icon: LucideIcon; options: { title: string; description?: string }[] }`, `services: Service[]`, `servicePath(slug: ServiceSlug): string` (= `demoPaths.home + "/" + slug`), `homeTasks: { title: string; icon: LucideIcon; href: string }[]`.
  - `DemoSplit({ children }: { children: ReactNode })`: `wrap` grid, `lg:grid-cols-[minmax(0,26rem)_1fr]`, children left, `HeroPanel` right.
  - `HeroPanel()`: `hidden lg:block`, about 32rem tall, `rounded-panel`, `aria-hidden`. Loads `../assets/hero.{jpg,jpeg,png,webp}` with `import.meta.glob` (eager, `?url`) like `Logo`; without the file it's `bg-action`.
  - `BackToServices()`: a Link to `demoPaths.home` with an `ArrowLeft` icon and the text "All services".
  - `TaskList({ children, label }: { children: ReactNode; label?: string })` sets `aria-label`. `TaskRow`'s `icon` becomes optional (no tile when absent).

Service data (titles, icons, then options with descriptions in brackets):

- `be-a-member` "Be a member" (`IdCard`): Register · Verify your MID number · Apply for MP2 savings
- `pay-online` "Pay online" (`CreditCard`): Regular savings (Mandatory contribution) · MP2 savings (Voluntary savings) · Housing loan · Housing loan processing fee · Multi-purpose loan · Calamity loan
- `loans` "Apply for and manage loans" (`House`): Apply for a short-term loan · Apply for a housing loan · Apply for a home equity appreciation loan · Authorize housing loan validation · View your loan status · Apply for a loan moratorium
- `view-records` "View records" (`FileText`): View your savings records · View your loan records
- `claim-savings` "Claim Pag-IBIG savings" (`HandCoins`): Regular savings maturity · MP2 savings maturity · Retirement · Optional withdrawal · Check the status of a claim

`homeTasks`, in this order: Be a member, Pay online, Apply for and manage loans, View records, Update records (`UserPen`, `demoPaths.updateRecords`), Claim Pag-IBIG savings.

Pages:

- **Home** in `DemoSplit`: eyebrow "Lingkod Pag-IBIG, 24/7", h1 "Pay, apply and check your Pag-IBIG records online" (keep the `whitespace-nowrap` around Pag-IBIG), "No queue, no branch visit.", a TaskList labelled "Services" of `homeTasks`, then "Create account" (primary, `demoPaths.createAccount`) and "Log in" (secondary, `demoPaths.logIn`) in `grid gap-2 min-[22.5rem]:grid-cols-2`. The MP2 balance panel and the MID field are gone.
- **ServiceMenu** (`:service` route) in `DemoSplit`: `BackToServices`, h1 the service title, TaskList labelled with the title, one `TaskRow` per option (no icon) linking to `demoPaths.notInDemo`. An unknown slug renders `NotInDemo`.
- **NotInDemo** in `DemoSplit`: `BackToServices`, h1 "This part isn’t in the demo", "The demo covers the main pages only. To do this for real, use the official Virtual Pag-IBIG.", and a primary Button "Go to the real Virtual Pag-IBIG" to `https://www.pagibigfundservices.com/virtualpagibig/`.
- **Routes** under `demo`: index → Home, `not-in-demo` → NotInDemo, `:service` → ServiceMenu. (Task 3 adds the static routes `log-in`, `create-account` and `update-records`; until then they fall through to "not in this demo".)
- **site.ts**: drop `demoHome` (use `demoPaths.home`); `loginHref = demoPaths.logIn`; `headerLinks` = Pag-IBIG Fund website (external), FAQs and Contact us (both `demoPaths.notInDemo`).

- [ ] **Step 1: Write the failing tests** in `demo/demo.test.tsx`. Use a `renderDemo(path)` helper that sets `sessionStorage[DISCLAIMER_STORAGE_KEY] = "1"` and renders `AppRoutes` in `MemoryRouter`:
  - `"lists the six services on the home, in the original order"`: the list named "Services" has links named, in order, Be a member, Pay online, Apply for and manage loans, View records, Update records, Claim Pag-IBIG savings, with hrefs `…/be-a-member`, `…/pay-online`, `…/loans`, `…/view-records`, `…/update-records`, `…/claim-savings`.
  - `"offers create account and log in under the services"`: within `main`, "Create account" → `demoPaths.createAccount` and "Log in" → `demoPaths.logIn`.
  - `"drops the mockup's balance and MID field from the home"`: `queryByText(/₱/)` and `queryByLabelText(/MID/)` are null.
  - `it.each(services)("lists the %s options, each to the not-in-demo page")`: at `servicePath(slug)`, h1 is the title, the list named by the title has `options.length` links, each `href` is `demoPaths.notInDemo`, and "All services" links to `demoPaths.home`.
  - `"opens a service from the home inside the app"`: click "Pay online" (user-event) → h1 "Pay online".
  - `"shows the not-in-demo page for an unknown demo address"`: at `/virtual-pagibig/demo/nope`, h1 "This part isn’t in the demo" and "Go to the real Virtual Pag-IBIG" → the real URL.
  - `"links FAQs and Contact us in the header to the not-in-demo page"`: within the banner both links exist with `href` `demoPaths.notInDemo`, and the header "Log in" goes to `demoPaths.logIn`.
- [ ] **Step 2: Run** `pnpm exec vp test src/concepts/virtual-pagibig/demo/demo.test.tsx`. Expected: FAIL (missing modules).
- [ ] **Step 3: Implement** the files above, add `src/concepts/virtual-pagibig/assets/hero.*` to `.gitignore`, and key header links by `label`.
- [ ] **Step 4: Run** `pnpm exec vp test` and `pnpm check`. Expected: all pass, including `routes.test.tsx`'s demo heading test.
- [ ] **Step 5: Commit** `Rebuild the demo home and add the service menus`.

### Task 3: Update records, log in and create account

**Files:**

- Create in `demo/`: `DemoForm.tsx`, `UpdateRecords.tsx`, `LogIn.tsx`, `CreateAccount.tsx`, `forms.test.tsx`
- Modify: `src/App.tsx` (routes `update-records`, `log-in`, `create-account`)

**Interfaces:**

- Consumes: `demoPaths`, `servicePath`, `DemoSplit`, `BackToServices` (Task 2).
- Produces: `DemoForm({ submitLabel, children }: { submitLabel: string; children: ReactNode })`. It shows a warning `Notice` titled "Demo only" with "Use made-up details. Nothing you type here is sent anywhere.", a `<form noValidate>` holding the children (`space-y-6`) and a full-width primary submit `Button`, and a `<div role="status">`. After submit the status holds an info `Notice`: "Demo only: nothing was sent."

Pages:

- **UpdateRecords** in `DemoSplit`: `BackToServices`, h1 "Update your records", "No MID number yet? " + Link "Register as a member" → `servicePath("be-a-member")`. `DemoForm` "Validate your record" with: Select "What to change" (Choose one, Mobile number), TextField "Pag-IBIG MID No." (hint "12 digits", `inputMode="numeric"`), "Last name", "First name", "Middle name (optional)", Select "Name extension (optional)" (None, Jr., Sr., II, III, IV), TextField "Birthdate" `type="date"`.
- **LogIn** in `DemoSplit`: h1 "Log in". `DemoForm` "Log in" with TextField "Email address" (`type="email"`) and "Password" (`type="password"`). Then links "I forgot my password", "First time logging in" and "Unlock my account" to `demoPaths.notInDemo`, then "No account yet? " + Link "Create account" → `demoPaths.createAccount`.
- **CreateAccount**, full width (`wrap`, no picture panel): h1 "Create your account", "Choose how to start.", then `grid gap-4 lg:grid-cols-3` of three Panels. Each has an h2 and a Button to `demoPaths.notInDemo`: "With your Loyalty Card Plus" / "Start with my card"; "Create it online" / "Start online"; "If you work overseas (OFW)" / "Start as an OFW". Then "Already have an account? " + Link "Log in" → `demoPaths.logIn`.

- [ ] **Step 1: Write the failing tests** in `demo/forms.test.tsx` (same `renderDemo` helper):
  - `"shows the update records form with visible labels and the demo warning"`: the seven labels above resolve with `getByLabelText`, and "Use made-up details" is shown.
  - `"says nothing was sent when the record is validated"`: click "Validate your record" → `getByRole("status")` contains "nothing was sent".
  - `"submits the log in with Enter and says nothing was sent"`: type into "Email address" with `{Enter}` → the status contains "nothing was sent", and h1 is still "Log in".
  - `"keeps the browser from filling in real details"`: every `input` and `select` on the log in and update records pages has `autocomplete="off"`, and "Password" has `type="password"`.
  - `"links the log in help to the not-in-demo page and offers create account"`: the three help links → `demoPaths.notInDemo`; within `main`, "Create account" → `demoPaths.createAccount`.
  - `"offers three ways to create an account"`: links "Start with my card", "Start online" and "Start as an OFW" → `demoPaths.notInDemo`; within `main`, "Log in" → `demoPaths.logIn`.
- [ ] **Step 2: Run** `pnpm exec vp test src/concepts/virtual-pagibig/demo/forms.test.tsx`. Expected: FAIL (missing pages: the paths render "not in this demo").
- [ ] **Step 3: Implement** the four files and add the three static routes before `:service`.
- [ ] **Step 4: Run** `pnpm exec vp test` and `pnpm check`. Expected: all pass.
- [ ] **Step 5: Commit** `Add the demo's update records, log in and create account pages`.

### Task 4: Page changes, docs and the browser check

**Files:**

- Create: `demo/useMoveToNewPage.ts`
- Modify: `DemoLayout.tsx`, `theme.css`, `src/test/setup.ts` (stub `window.scrollTo`), `demo/demo.test.tsx`, `README.md`

**Interfaces:**

- Consumes: the routes from Tasks 2 and 3.
- Produces: `useMoveToNewPage(): void`, called in `DemoLayout`. When `location.pathname` changes, but not on the first render, it calls `window.scrollTo(0, 0)`, sets `tabIndex = -1` on `main h1` and focuses it with `{ preventScroll: true }`. `theme.css` adds `.vp [tabindex="-1"]:focus-visible { outline: none }`, since a focused title needs no ring.

- [ ] **Step 1: Write the failing tests** in `demo/demo.test.tsx`:
  - `"moves focus to the new page's title and scrolls to the top after a page change"`: spy on `window.scrollTo`, click "Pay online" → `document.activeElement` is the h1 "Pay online", and `scrollTo` was called with `(0, 0)`.
  - `"leaves focus alone on the first page load"`: render the home → `document.activeElement` is not the h1.
- [ ] **Step 2: Run** `pnpm exec vp test src/concepts/virtual-pagibig/demo/demo.test.tsx`. Expected: the first test FAILS (focus stays on the clicked link).
- [ ] **Step 3: Implement** the hook, the theme rule and the `scrollTo` stub. Update `README.md`'s demo line to list its pages and the optional `assets/hero.*` photo.
- [ ] **Step 4: Run** `pnpm exec vp test` and `pnpm check`. Expected: all pass. Then check in Chrome at `http://localhost:5174`:
  - Every demo page at 1440 and 1024 shows the two-column split with the panel; at 768, 390 and 320 there's one column and no panel.
  - Nothing scrolls sideways at any of those widths.
  - Clicking through home → a service → an option → "All services" stays in the app without a reload.
  - The disclaimer still opens on a fresh tab.
- [ ] **Step 5: Commit** `Move focus to the new page's title after navigation`.
