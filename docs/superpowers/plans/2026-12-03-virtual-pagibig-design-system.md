# Virtual Pag-IBIG Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Virtual Pag-IBIG concept's design system (tokens, nine components, a disclaimer dialog) and a style guide page that shows all of it, at `/virtual-pagibig/design-system`.

**Architecture:** Tailwind v4's theme holds semantic names (`ink`, `action`, `surface`…) that point at CSS variables; the concept sets those variables on a `.vp` root element, so later concepts can set their own. Everything for the concept lives in `src/concepts/virtual-pagibig/`. React Router (declarative mode) serves a concepts index at `/` and the style guide.

**Tech Stack:** React 19, TypeScript 7, Vite+ (`vp`), pnpm via mise, Tailwind CSS 4.3 (`tailwindcss`, `@tailwindcss/vite`), `react-router` 8, `lucide-react`, `@fontsource-variable/hanken-grotesk`, tests with `vp test` (Vitest) + `@testing-library/react` + `@testing-library/user-event` + `jsdom`.

**Spec:** `docs/superpowers/specs/2026-12-03-virtual-pagibig-design-system-design.md`. Read it first; this plan does not repeat its rationale.

## Global Constraints

- Run everything from the repo root; `pnpm` resolves through mise (`mise.toml`: node 26, pnpm 12). Add dependencies with `pnpm add` / `pnpm add -D`, never npm.
- Test imports come from `vite-plus/test` and config from `vite-plus` (the lint rule `vite-plus/prefer-vite-plus-imports` is an error). No `@testing-library/jest-dom`: assert with plain `expect` on DOM attributes.
- `pnpm check` (format, lint, types) and `pnpm exec vp test` must pass at the end of every task.
- Colour tokens, exact values: `ink #14213D`, `ink-muted #4B5567`, `action #1F3F7F`, `action-hover #183265`, `on-action #FFFFFF`, `tint #EAF0F9`, `surface #F4F6F9`, `ground #FFFFFF`, `line #E3E7EE`, `line-strong #7A8598`, `danger #B42318`, `danger-tint #FDECEA`, `success #1F7A4D`, `success-tint #E8F5EE`, `warning #8A5A00`, `warning-tint #FFF4DB`. (`on-action` is the white used for text on `action`; added by this plan because Tailwind's default `white` is cleared.)
- Type tokens in rem so a user's font size setting scales them: `title` 1.875rem/2.25rem → 2.5rem/3rem from 1024px, 600, -0.02em; `heading` 1.5rem/1.875rem → 1.75rem/2.25rem, 600, -0.015em; `subhead` 1.25rem/1.75rem, 600; `body` 1rem/1.5rem, 400; `label` 0.875rem/1.25rem, 500. Weights 400/500/600 only. Nothing under 0.875rem.
- Spacing steps 4, 8, 12, 16, 24, 32, 48, 64px (Tailwind `1 2 3 4 6 8 12 16`). Radius `control` 8px, `panel` 12px. No shadows. Breakpoints `sm` 40rem, `lg` 64rem only. Content max width 1120px; gutter 16px, 24px from `sm`, 32px from `lg`.
- Buttons and inputs 48px tall; touch targets 44px minimum; task rows 56px minimum.
- Focus: `outline: 3px solid` `action`, `outline-offset: 2px`, on `:focus-visible`; on navy grounds the outline is `on-action`.
- Motion: colour/background transitions of 150ms only, none under `prefers-reduced-motion: reduce`.
- Sentence case everywhere; `tabular-nums` on amounts, MID numbers and dates.
- Never draw or imitate the Pag-IBIG logo. The real file is git-ignored (`src/concepts/virtual-pagibig/assets/logo.*`).
- Forms never send data anywhere (no `action`, submit handlers call `preventDefault`).
- Never remove the disclaimer dialog or the "Unofficial concept" label.
- Commit after each task (local only, never push). End every commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. The pre-commit hook runs `vp check --fix` on staged files.

## Review Focus

1. **Storage blocked** (Safari private mode, storage disabled): `sessionStorage` throws. The disclaimer must still open, close with "I understand", and the page must not crash. Test in Task 3.
2. **StrictMode double mount:** `showModal()` on an already-open dialog throws `InvalidStateError` in browsers. The dialog must open once without throwing. Test in Task 3 (the test polyfill throws like a browser does).
3. **Hint and error together:** a field with both must announce both, hint first. Test in Task 5.
4. **Keyboard on navy:** a focused link in the footer must show a visible ring (white on navy, not navy on navy). Test in Task 7, checked by eye in Task 8.
5. **320px wide screens and long words:** long task titles and error messages wrap; nothing scrolls sideways, chevrons and buttons stay on screen. Checked by eye at 320 in Task 8.

---

### Task 1: Tooling, routing and the concepts index

**Files:**

- Modify: `package.json`, `vite.config.ts`, `index.html` (title "Design things"), `src/main.tsx`, `.gitignore`
- Rewrite: `src/App.tsx` (routes), `src/index.css` (Tailwind + semantic theme)
- Create: `src/pages/ConceptsIndex.tsx`, `src/test/setup.ts`, `src/App.test.tsx`
- Delete: `src/App.css`, `src/assets/` (hero.png, react.svg, vite.svg), `public/icons.svg`

**Interfaces:**

- Produces: `AppRoutes(): JSX.Element` in `src/App.tsx` (a `<Routes>` tree, no router inside, so tests wrap it in `MemoryRouter`); `src/main.tsx` renders `<BrowserRouter><AppRoutes /></BrowserRouter>` in `StrictMode`.
- Produces: the Tailwind utilities every later task uses: colours `ink ink-muted action action-hover on-action tint surface ground line line-strong danger danger-tint success success-tint warning warning-tint`; text `title heading subhead body label`; radius `rounded-control rounded-panel`; `font-sans`; breakpoints `sm lg`.
- Produces: `src/test/setup.ts`, which every later test relies on (cleanup after each test, `<dialog>` polyfill).

- [ ] **Step 1: Install dependencies**

Run: `pnpm add tailwindcss @tailwindcss/vite react-router lucide-react @fontsource-variable/hanken-grotesk` then `pnpm add -D @testing-library/react @testing-library/user-event jsdom`
Expected: all added to `package.json`, `pnpm-lock.yaml` updated.

- [ ] **Step 2: Configure Vite+**

In `vite.config.ts`: add `tailwindcss()` from `@tailwindcss/vite` next to `react()` inside the existing `lazyPlugins(() => [...])`, and add `test: { environment: "jsdom", setupFiles: ["./src/test/setup.ts"], include: ["src/**/*.test.{ts,tsx}"] }`.

- [ ] **Step 3: Write `src/test/setup.ts`**

- `afterEach(cleanup)` (from `vite-plus/test` and `@testing-library/react`).
- If `HTMLDialogElement.prototype.showModal` is missing, define `showModal()` (throws `new DOMException("already open", "InvalidStateError")` when `this.open`, else sets `open = true`) and `close()` (sets `open = false` and dispatches a `close` event). Define them only when missing, so a jsdom that implements them is used as is.

- [ ] **Step 4: Write the failing test `src/App.test.tsx`**

```tsx
it("lists the Virtual Pag-IBIG concept on the index", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  const link = screen.getByRole("link", { name: /virtual pag-ibig/i });
  expect(link.getAttribute("href")).toBe("/virtual-pagibig/design-system");
});
```

- [ ] **Step 5: Run it to see it fail**

Run: `pnpm exec vp test src/App.test.tsx`
Expected: FAIL (`AppRoutes` is not exported).

- [ ] **Step 6: Write `src/index.css`**

- `@import "tailwindcss";`
- An `@theme` block that clears `--color-*`, `--font-*`, `--font-weight-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--breakpoint-*` (`: initial`), then sets `--breakpoint-sm: 40rem; --breakpoint-lg: 64rem;` and `--font-weight-normal: 400; --font-weight-medium: 500; --font-weight-semibold: 600;`.
- An `@theme inline` block mapping every colour token to a variable of the same name (`--color-ink: var(--ink);` …), `--font-sans: var(--font-body);`, the five text tokens to variables with their `--line-height`, `--letter-spacing` and `--font-weight` sub-properties (`--text-title: var(--t-title); --text-title--line-height: var(--t-title-lh); --text-title--letter-spacing: -0.02em; --text-title--font-weight: 600;`), and `--radius-control: 0.5rem; --radius-panel: 0.75rem;`.
- `@utility wrap { max-width: 70rem; margin-inline: auto; padding-inline: 1rem; }` with `1.5rem` from `40rem` and `2rem` from `64rem` (the content width and gutters; later tasks use the `wrap` class).
- `:root` defaults so pages outside a concept still render: `--ink: #1a1a1a; --ground: #ffffff; --action: #1a1a1a; --line: #e5e5e5; --font-body: system-ui, sans-serif;` and the five `--t-*` sizes at their phone values.

- [ ] **Step 7: Write `AppRoutes` and `ConceptsIndex`**

`AppRoutes`: `<Routes>` with `/` → `<ConceptsIndex />` (the concept routes arrive in Task 2). `ConceptsIndex`: an `h1` "Design things", one sentence ("Redesign concepts. Each one is unofficial."), and a react-router `<Link to="/virtual-pagibig/design-system">Virtual Pag-IBIG: design system</Link>`. Update `src/main.tsx` as in Interfaces.

- [ ] **Step 8: Ignore the logo file**

Append to `.gitignore`: `# Real Pag-IBIG logo: local only` and `src/concepts/virtual-pagibig/assets/logo.*`.

- [ ] **Step 9: Run tests and checks**

Run: `pnpm exec vp test` then `pnpm check` then `pnpm build`
Expected: test PASS; check passes; build succeeds.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "Set up Tailwind v4, routing and tests

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Concept theme, contrast helper and layout

**Files:**

- Create: `src/concepts/virtual-pagibig/theme.css`, `src/concepts/virtual-pagibig/ConceptLayout.tsx`, `src/concepts/virtual-pagibig/lib/contrast.ts`, `src/concepts/virtual-pagibig/lib/contrast.test.ts`, `src/concepts/virtual-pagibig/pages/DesignSystem.tsx` (a stub: `h1` "Design system")
- Modify: `src/App.tsx` (add the concept routes)

**Interfaces:**

- Consumes: the Tailwind utilities from Task 1.
- Produces: `contrastRatio(foreground: string, background: string): number` (inputs `#RRGGBB`, case-insensitive; unrounded WCAG 2 ratio). Throws `Error` on anything else.
- Produces: `ConceptLayout(): JSX.Element` (a `div.vp` with `min-h-dvh bg-ground text-ink font-sans text-body`, rendering `<Outlet />` inside `<main>`). Tasks 3 and 7 add to it.
- Produces: routes `/virtual-pagibig` (layout) with child `design-system` → `DesignSystem`.

- [ ] **Step 1: Write the failing tests `contrast.test.ts`**

```ts
it("matches WCAG ratios for the palette", () => {
  expect(contrastRatio("#14213D", "#FFFFFF")).toBeCloseTo(15.97, 2);
  expect(contrastRatio("#1F3F7F", "#FFFFFF")).toBeCloseTo(10.12, 2);
  expect(contrastRatio("#7A8598", "#FFFFFF")).toBeCloseTo(3.73, 2);
  expect(contrastRatio("#4B5567", "#F4F6F9")).toBeCloseTo(6.94, 2);
});
it("is symmetric", () => {
  expect(contrastRatio("#FFFFFF", "#14213D")).toBeCloseTo(contrastRatio("#14213D", "#FFFFFF"), 10);
});
it("rejects non-hex input", () => {
  expect(() => contrastRatio("navy", "#FFFFFF")).toThrow();
});
```

- [ ] **Step 2: Run to see them fail**

Run: `pnpm exec vp test src/concepts/virtual-pagibig/lib/contrast.test.ts`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement `contrastRatio` in `lib/contrast.ts`**

WCAG 2 relative luminance (sRGB channel: `c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4`), ratio `(lighter + 0.05) / (darker + 0.05)`.

- [ ] **Step 4: Write `theme.css`**

Import it from `ConceptLayout.tsx`, together with `@fontsource-variable/hanken-grotesk`. On `.vp`: every colour variable from Global Constraints; `--font-body: "Hanken Grotesk Variable", system-ui, sans-serif`; `--t-title 1.875rem`, `--t-title-lh 2.25rem`, `--t-heading 1.5rem`, `--t-heading-lh 1.875rem`, `--t-subhead 1.25rem`, `--t-subhead-lh 1.75rem`, `--t-body 1rem`, `--t-body-lh 1.5rem`, `--t-label 0.875rem`, `--t-label-lh 1.25rem`; from `64rem`, title 2.5rem/3rem and heading 1.75rem/2.25rem. Also on `.vp`: the focus rule (`.vp :focus-visible { outline: 3px solid var(--action); outline-offset: 2px }`, and `.vp [data-tone="inverse"] :focus-visible { outline-color: var(--on-action) }`), and the reduced-motion rule (`transition: none` under `prefers-reduced-motion: reduce`).

- [ ] **Step 5: Add `ConceptLayout`, the stub page and the routes**

- [ ] **Step 6: Run tests and checks**

Run: `pnpm exec vp test` then `pnpm check`
Expected: PASS. Then `pnpm dev`, open `/virtual-pagibig/design-system`: the heading is in Hanken Grotesk, navy-black on white.

- [ ] **Step 7: Commit** (`Add Virtual Pag-IBIG theme and layout`, with the attribution line)

---

### Task 3: Dialog and the disclaimer

**Files:**

- Create: `src/concepts/virtual-pagibig/components/Dialog.tsx`, `components/Disclaimer.tsx`, `components/Disclaimer.test.tsx`
- Modify: `ConceptLayout.tsx` (render `<Disclaimer />` last inside `.vp`)

**Interfaces:**

- Consumes: `Button` does not exist yet; the disclaimer uses a plain `<button>` with the primary button classes, which Task 4 replaces with `<Button>`.
- Produces: `Dialog(props: { open: boolean; onClose: () => void; title: string; children: ReactNode; actions: ReactNode }): JSX.Element` (native `<dialog>`, `aria-labelledby` the title, `aria-describedby` the body; calls `showModal()` when `open` turns true and only if `!dialog.open`; calls `onClose` on the dialog's `close` event, which also covers Escape). Look: `bg-ground rounded-panel p-6`, width `min(100% - 2rem, 28rem)`, backdrop `backdrop:bg-ink/50`.
- Produces: `Disclaimer(): JSX.Element` and `DISCLAIMER_STORAGE_KEY = "vp-disclaimer-ack"`. Opens on mount unless `sessionStorage[DISCLAIMER_STORAGE_KEY] === "1"`. Any close (button or Escape) sets it to `"1"`. Storage access wrapped in `try/catch`: a failure counts as "not acknowledged" when reading and is ignored when writing.

Exact copy:

- Title: `This is not the official Virtual Pag-IBIG`
- Body: `This is a hobby redesign concept made by an independent designer. It is not a government website and is not connected to Pag-IBIG Fund. Nothing you type here is sent anywhere.`
- Link: `Go to the real Virtual Pag-IBIG` → `https://www.pagibigfundservices.com/virtualpagibig/`
- Button: `I understand`

- [ ] **Step 1: Write the failing tests `Disclaimer.test.tsx`**

`beforeEach(() => sessionStorage.clear())`. Tests:

```tsx
const dialog = () => document.querySelector("dialog")!;

it("opens on a first visit", () => {
  render(<Disclaimer />);
  expect(dialog().open).toBe(true);
  expect(
    screen.getByRole("dialog", { name: "This is not the official Virtual Pag-IBIG" }),
  ).toBeTruthy();
});
it("closes on 'I understand' and stays closed for the session", async () => {
  const { unmount } = render(<Disclaimer />);
  await userEvent.click(screen.getByRole("button", { name: "I understand" }));
  expect(dialog().open).toBe(false);
  expect(sessionStorage.getItem(DISCLAIMER_STORAGE_KEY)).toBe("1");
  unmount();
  render(<Disclaimer />);
  expect(dialog().open).toBe(false);
});
it("still opens and closes when storage throws", async () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  render(<Disclaimer />);
  await userEvent.click(screen.getByRole("button", { name: "I understand" }));
  expect(dialog().open).toBe(false);
});
it("opens once under StrictMode without throwing", () => {
  render(
    <StrictMode>
      <Disclaimer />
    </StrictMode>,
  );
  expect(document.querySelectorAll("dialog")).toHaveLength(1);
  expect(dialog().open).toBe(true);
});
it("links to the real site", () => {
  render(<Disclaimer />);
  expect(
    screen.getByRole("link", { name: "Go to the real Virtual Pag-IBIG" }).getAttribute("href"),
  ).toBe("https://www.pagibigfundservices.com/virtualpagibig/");
});
```

(`vi.restoreAllMocks()` in an `afterEach`. The tests read `dialog.open` rather than the accessibility tree, because jsdom may not hide a closed `<dialog>`.)

- [ ] **Step 2: Run to see them fail**

Run: `pnpm exec vp test src/concepts/virtual-pagibig/components/Disclaimer.test.tsx`
Expected: FAIL (module not found).

- [ ] **Step 3: Implement `Dialog` and `Disclaimer`** to the Interfaces above, and add `<Disclaimer />` to `ConceptLayout`.

- [ ] **Step 4: Run tests and checks**

Run: `pnpm exec vp test` then `pnpm check`
Expected: PASS. In `pnpm dev`, the dialog opens on `/virtual-pagibig/design-system`, Tab stays inside it, Escape closes it, and a reload in the same tab does not bring it back while a new tab does.

- [ ] **Step 5: Commit** (`Add disclaimer dialog`, with the attribution line)

---

### Task 4: Button and Link

**Files:**

- Create: `components/Button.tsx`, `components/Button.test.tsx`, `components/Link.tsx`
- Modify: `components/Disclaimer.tsx` (use `<Button>` for "I understand", `<Link>` for the real-site link)

**Interfaces:**

- Produces: `Button(props: ButtonProps): JSX.Element` where `ButtonProps = { variant?: "primary" | "secondary"; fullWidth?: boolean } & (({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>))`. Default variant `primary`. Without `href`: `<button>` with `type` defaulting to `"button"`. With `href`: `<a>`. Both 48px tall (`h-12`), `px-6`, `rounded-control`, `text-body font-medium`, `inline-flex items-center justify-center gap-2`. Primary: `bg-action text-on-action hover:bg-action-hover`. Secondary: `text-action` with a 1.5px inset `action` ring, `hover:bg-tint`. Disabled (button only): 40% opacity, `cursor-not-allowed`, no hover change. `fullWidth` → `w-full`.
- Produces: `Link(props: AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: "default" | "inverse" }): JSX.Element`. Always underlined (`underline underline-offset-3`), `font-medium`; `default` is `text-action` (visited the same), `inverse` is `text-on-action`.

- [ ] **Step 1: Write the failing tests `Button.test.tsx`**

```tsx
it("renders a button of type button by default", () => {
  render(<Button>Log in</Button>);
  expect(screen.getByRole("button", { name: "Log in" }).getAttribute("type")).toBe("button");
});
it("keeps an explicit submit type", () => {
  render(<Button type="submit">Send</Button>);
  expect(screen.getByRole("button", { name: "Send" }).getAttribute("type")).toBe("submit");
});
it("renders a link when given href", () => {
  render(<Button href="/register">Create account</Button>);
  expect(screen.getByRole("link", { name: "Create account" }).getAttribute("href")).toBe(
    "/register",
  );
});
```

- [ ] **Step 2: Run to see them fail** (`pnpm exec vp test src/concepts/virtual-pagibig/components/Button.test.tsx`, FAIL: module not found)

- [ ] **Step 3: Implement `Button` and `Link`**, then switch `Disclaimer` to them.

- [ ] **Step 4: Run tests and checks** (`pnpm exec vp test`, `pnpm check`: PASS)

- [ ] **Step 5: Commit** (`Add Button and Link`, with the attribution line)

---

### Task 5: TextField and Select

**Files:**

- Create: `components/FieldFrame.tsx` (shared label, hint and error), `components/TextField.tsx`, `components/Select.tsx`, `components/TextField.test.tsx`

**Interfaces:**

- Produces: `FieldFrame(props: { id: string; label: string; hint?: string; error?: string; children: ReactNode }): JSX.Element` and `describedBy(id: string, hint?: string, error?: string): string | undefined` (returns `"<id>-hint <id>-error"` with only the parts present, hint first; `undefined` when neither).
- Produces: `TextField(props: { label: string; hint?: string; error?: string } & InputHTMLAttributes<HTMLInputElement>): JSX.Element` and `Select(props: { label: string; hint?: string; error?: string; children: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>): JSX.Element`. `id` defaults to `useId()`. The control: `h-12 w-full rounded-control border border-line-strong bg-ground px-4 text-body`; with an error, `border-danger` and `aria-invalid="true"`. Label `text-label` above (gap 6px). Hint `text-label text-ink-muted`; error `text-label text-danger` with a small `CircleAlert` icon, under the control. Select keeps the native `<select>` with a `ChevronDown` icon on the right (`appearance-none`, `pointer-events-none` icon).

- [ ] **Step 1: Write the failing tests `TextField.test.tsx`**

```tsx
it("labels the input", () => {
  render(<TextField label="Pag-IBIG MID No." />);
  expect(screen.getByLabelText("Pag-IBIG MID No.").tagName).toBe("INPUT");
});
it("describes the input with hint then error, and marks it invalid", () => {
  render(
    <TextField
      label="Pag-IBIG MID No."
      hint="12 digits"
      error="Enter all 12 digits of your MID number"
    />,
  );
  const input = screen.getByLabelText("Pag-IBIG MID No.");
  const ids = input.getAttribute("aria-describedby")!.split(" ");
  expect(ids.map((id) => document.getElementById(id)!.textContent)).toEqual([
    "12 digits",
    "Enter all 12 digits of your MID number",
  ]);
  expect(input.getAttribute("aria-invalid")).toBe("true");
});
it("has no description or invalid state without hint or error", () => {
  render(<TextField label="Email" />);
  const input = screen.getByLabelText("Email");
  expect(input.hasAttribute("aria-describedby")).toBe(false);
  expect(input.hasAttribute("aria-invalid")).toBe(false);
});
it("labels the select the same way", () => {
  render(
    <Select label="Change type" error="Choose what to change">
      <option>Mobile number</option>
    </Select>,
  );
  expect(screen.getByLabelText("Change type").getAttribute("aria-invalid")).toBe("true");
});
```

- [ ] **Step 2: Run to see them fail** (`pnpm exec vp test src/concepts/virtual-pagibig/components/TextField.test.tsx`, FAIL: module not found)

- [ ] **Step 3: Implement `FieldFrame`, `describedBy`, `TextField` and `Select`**

- [ ] **Step 4: Run tests and checks** (PASS)

- [ ] **Step 5: Commit** (`Add TextField and Select`, with the attribution line)

---

### Task 6: TaskList, Panel and Notice

**Files:**

- Create: `components/TaskList.tsx`, `components/TaskList.test.tsx`, `components/Panel.tsx`, `components/Notice.tsx`

**Interfaces:**

- Produces: `TaskList(props: { children: ReactNode }): JSX.Element` (`<ul>` with a top `line` border) and `TaskRow(props: { href: string; icon: LucideIcon; title: string; description?: string }): JSX.Element` (`<li>` holding one `<a>` that fills the row: `min-h-14`, `py-3`, `gap-3`, bottom `line` border, `hover:bg-surface`; a 36px `bg-tint text-action rounded-control` icon tile with the 20px icon at stroke 1.75 and `aria-hidden`; the title `text-body font-medium`, the description `text-label text-ink-muted`; a `ChevronRight` in `text-ink-muted` that never shrinks (`shrink-0`); the title wraps (`min-w-0`, `break-words`)).
- Produces: `Panel(props: HTMLAttributes<HTMLDivElement>): JSX.Element` (`bg-surface rounded-panel p-4 sm:p-6`, merges `className`).
- Produces: `Notice(props: { tone: "info" | "success" | "warning" | "danger"; title?: string; children: ReactNode }): JSX.Element` (`rounded-panel p-4 flex gap-3`; ground and icon per tone: info `bg-tint` + `Info` in `text-action`; success `bg-success-tint` + `CircleCheck` in `text-success`; warning `bg-warning-tint` + `TriangleAlert` in `text-warning`; danger `bg-danger-tint` + `CircleAlert` in `text-danger`; text stays `text-ink`; title `font-semibold`). No close button, no live-region role (it is static content).

- [ ] **Step 1: Write the failing test `TaskList.test.tsx`**

```tsx
it("makes the whole row one link named by its title", () => {
  render(
    <TaskList>
      <TaskRow
        href="/pay"
        icon={CreditCard}
        title="Pay contributions and loans"
        description="Regular savings, MP2, housing loan"
      />
    </TaskList>,
  );
  const link = screen.getByRole("link", { name: /pay contributions and loans/i });
  expect(link.getAttribute("href")).toBe("/pay");
  expect(screen.getAllByRole("link")).toHaveLength(1);
});
```

- [ ] **Step 2: Run to see it fail** (FAIL: module not found)

- [ ] **Step 3: Implement `TaskList`, `TaskRow`, `Panel`, `Notice`**

- [ ] **Step 4: Run tests and checks** (PASS)

- [ ] **Step 5: Commit** (`Add TaskList, Panel and Notice`, with the attribution line)

---

### Task 7: Logo, Header and Footer

**Files:**

- Create: `components/Logo.tsx`, `components/Header.tsx`, `components/Header.test.tsx`, `components/Footer.tsx`, `components/Footer.test.tsx`, `src/concepts/virtual-pagibig/site.ts`
- Modify: `ConceptLayout.tsx` (Header above `<main>`, Footer below it)

**Interfaces:**

- Produces: `Logo(): JSX.Element`. Finds the real file with `import.meta.glob("../assets/logo.{svg,png,webp}", { eager: true, query: "?url", import: "default" })`. With a file: `<img alt="Virtual Pag-IBIG" class="h-8 w-auto">`. Without: a 28px `bg-action rounded-control` square (`aria-hidden`) plus the text "Virtual Pag-IBIG" (`font-semibold`). Never draws anything resembling the real mark.
- Produces: `Header(props: { links: { label: string; href: string }[]; loginHref: string }): JSX.Element`. A `<header>` with a bottom `line` border, 64px tall, inside the content `.wrap` (max width 1120px, gutters per Global Constraints). Left: `Logo` and, beside it, the label `Unofficial concept` (`text-label text-ink-muted`, `rounded-control border border-line px-2`). Right: from `lg`, at most the first three `links` as `Link`s, then a primary `Button` "Log in" to `loginHref`. Under `lg` only the logo, the label and "Log in". No menu button.
- Produces: `Footer(props: { groups: { title: string; links: { label: string; href: string }[] }[] }): JSX.Element`. `<footer data-tone="inverse" class="bg-action text-on-action">`: a "Need help?" block (hotline, email, from `site.ts`), the `groups` as columns of `Link tone="inverse"` (h3 titles, sentence case), and a legal row: `Unofficial hobby concept. Not connected to Pag-IBIG Fund.`
- Produces: `site.ts` exports `headerLinks = [{ label: "Pag-IBIG Fund website", href: "https://www.pagibigfund.gov.ph/" }]` (FAQs and Contact us join when those pages exist), `loginHref = "#log-in"`, `contact = { hotline: "(02) 8724-4244", hotlineHref: "tel:+63287244244", email: "contactus@pagibigfund.gov.ph" }`, `footerGroups = []`. The branch locator joins `contact` once its URL is confirmed.

- [ ] **Step 1: Write the failing tests**

`Header.test.tsx`:

```tsx
it("always shows the unofficial label and the log in action", () => {
  render(<Header links={[]} loginHref="#log-in" />);
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Log in" }).getAttribute("href")).toBe("#log-in");
});
it("shows at most three header links", () => {
  const links = ["A", "B", "C", "D"].map((label) => ({ label, href: `#${label}` }));
  render(<Header links={links} loginHref="#log-in" />);
  expect(screen.queryByRole("link", { name: "D" })).toBeNull();
});
```

`Footer.test.tsx`:

```tsx
it("marks itself as an inverse surface so focus rings turn white", () => {
  const { container } = render(<Footer groups={[]} />);
  expect(container.querySelector("footer")!.getAttribute("data-tone")).toBe("inverse");
});
it("carries the unofficial line", () => {
  render(<Footer groups={[]} />);
  expect(screen.getByText(/not connected to pag-ibig fund/i)).toBeTruthy();
});
```

- [ ] **Step 2: Run to see them fail** (FAIL: modules not found)

- [ ] **Step 3: Implement `Logo`, `Header`, `Footer`, `site.ts`**, and add Header and Footer to `ConceptLayout` with the `site.ts` data.

- [ ] **Step 4: Run tests and checks** (PASS). In `pnpm dev`, Tab into the footer: the ring is white on navy.

- [ ] **Step 5: Commit** (`Add Logo, Header and Footer`, with the attribution line)

---

### Task 8: The style guide page

**Files:**

- Create: `src/concepts/virtual-pagibig/tokens.ts`, `pages/design-system/ColourSection.tsx`, `pages/design-system/TypeSection.tsx`, `pages/design-system/SpacingSection.tsx`, `pages/design-system/ComponentsSection.tsx`, `pages/design-system/ExampleScreen.tsx`, `pages/DesignSystem.test.tsx`
- Modify: `pages/DesignSystem.tsx` (replace the stub), `README.md` (a "Concepts" section: Virtual Pag-IBIG, its route, the disclaimer, where to put the logo file)

**Interfaces:**

- Consumes: every component above, `contrastRatio`.
- Produces: `colourTokens: { name: string; use: string; kind: "text" | "fill" | "line" }[]` in `tokens.ts`, one entry per colour in Global Constraints with the spec's "Use" column. Values are **not** repeated in TS: `ColourSection` reads each from the `.vp` element with `getComputedStyle(el).getPropertyValue(`--${name}`).trim()`, so `theme.css` stays the only source.

Page content, top to bottom, in the content `.wrap`, each section an `h2` with `text-heading`:

1. **Colour:** a swatch per token: the colour, its name, the hex read from CSS, its use, and for `text` tokens the contrast on `ground`, `surface` and `tint` (`contrastRatio(...).toFixed(1)` + `:1`); for `fill` tokens that hold text (`action`, `danger`, `success`, `warning`) the contrast of `on-action` or `ink` on it, whichever is used; `line-strong` shows its ratio on `ground` with the note "3:1 needed for borders".
2. **Type:** each of the five sizes as a specimen line ("Pay, apply and check your records") with its numbers (size/line height, weight) at the current width.
3. **Spacing and radius:** the eight steps as bars with their px; the two radii as boxes.
4. **Components:** Button primary and secondary (normal, disabled, and full width at phone width); Link; TextField (empty, with hint, with error, the hint+error case using the MID copy from Task 5); Select; TaskList with four rows (Pay contributions and loans / Apply for a loan / View your records / Claim your savings, one with a description long enough to wrap at 320px); Panel; the four Notices; a "Show the disclaimer" button that clears the storage key and opens `Disclaimer` again.
5. **Example screen:** at most 360px wide, centred, framed by a `line` border and `rounded-panel`, rebuilding the picked mockup from real components: eyebrow `Lingkod Pag-IBIG, 24/7` (`text-label text-ink-muted`), title `Pay, apply and check your Pag-IBIG records online`, line `No queue, no branch visit. Sign in with your MID number.`, buttons `Create account` / `Log in` side by side, a TaskList of three rows, a Panel "MP2 savings balance" `₱ 48,250.00` (`text-title tabular-nums`) "Updated 2 Dec 2026", a TextField "Pag-IBIG MID No." with hint `12 digits, on your Loyalty Card or payslip`, and the link `I don’t know my MID number`. Its form calls `preventDefault` and sends nothing.

- [ ] **Step 1: Write the failing test `DesignSystem.test.tsx`**

```tsx
it("shows every colour token with its contrast", () => {
  render(
    <MemoryRouter initialEntries={["/virtual-pagibig/design-system"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  for (const token of colourTokens)
    expect(screen.getByText(token.name, { selector: "code" })).toBeTruthy();
});
```

(jsdom does not apply `theme.css`, so this test checks structure only; the values are checked by eye in Step 4.)

- [ ] **Step 2: Run to see it fail** (FAIL: `colourTokens` not exported)

- [ ] **Step 3: Implement `tokens.ts`, the five sections and `DesignSystem`**, then the README section.

- [ ] **Step 4: Check by eye**

Run: `pnpm dev`, open `/virtual-pagibig/design-system` at 320, 360, 768 and 1280 wide (browser responsive mode).
Expected: the disclaimer opens first; every swatch shows a hex and the contrast numbers match the spec (ink on white 16.0:1, action 10.1:1, line-strong 3.7:1); title is 30px under 1024 and 40px from 1024; nothing scrolls sideways at 320; the long task title wraps with its chevron still visible; Tab shows a navy ring on the page and a white ring in the footer; with "reduce motion" on, hovers change colour instantly.

- [ ] **Step 5: Run all tests, checks and the build**

Run: `pnpm exec vp test` then `pnpm check` then `pnpm build`
Expected: all PASS, build succeeds.

- [ ] **Step 6: Commit** (`Add the Virtual Pag-IBIG style guide page`, with the attribution line)
