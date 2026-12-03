# Virtual Pag-IBIG FAQs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the demo header's FAQs a real demo page, so it no longer opens "This part isn't in the demo". Contact us is out of scope and keeps opening it.

**Architecture:** FAQs is a new route under `/virtual-pagibig/demo` inside `DemoLayout`. Its content is data in `demo/faqs.ts` (like `services.ts`), rendered by `demo/Faqs.tsx` as native `<details>` rows. `DemoSplit` gains an optional `aside` so the FAQs page shows a `ContactPanel` where other pages show the photo.

**Tech Stack:** React 19, React Router 8 (declarative), Tailwind CSS 4 with `cn`, lucide-react, Vitest via `vp test` with Testing Library and user-event.

**Spec:** `docs/superpowers/specs/2026-12-04-virtual-pagibig-faqs-design.md` (builds on `2026-12-03-virtual-pagibig-demo-pages-design.md`).

## Global Constraints

- Classes stay inline in the JSX, joined with `cn` from `src/concepts/virtual-pagibig/lib/cn.ts`. No class strings in variables or lookup tables; share styles with a component.
- The disclaimer dialog and the header's "Unofficial concept" label stay on every demo page.
- No agency photo or logo in git. The contact panel is a plain navy panel (`bg-action text-on-action`), no image.
- One responsive site: the contact panel sits right of the questions from 64rem (`lg`), below them on phones.
- Copy keeps the original's meaning in plain sentence case; nothing is invented beyond it. Use the copy in Task 1 Step 3.
- Test command: `pnpm exec vp test`. Checks: `pnpm check`.

## Review Focus

1. FAQs in the header must change page inside the app (a router link), not reload. Pinned in Task 1.
2. Contact us must still open the not-in-demo page now that it no longer shares an href with FAQs. Pinned in Task 1.
3. `/virtual-pagibig/demo/faqs` must show the FAQs page, not be swallowed by the `:service` route (which would show "not in the demo"). Pinned in Task 1.
4. Every question starts closed, and clicking a question opens its answer. Pinned in Task 1.
5. The FAQs page keeps the "Unofficial concept" label and the "All services" way back. Pinned in Task 1.

---

### Task 1: FAQs page

**Files:**

- Create: `src/concepts/virtual-pagibig/demo/faqs.ts`, `demo/Faqs.tsx`, `demo/ContactPanel.tsx`
- Modify: `demo/paths.ts` (add `faqs`), `demo/DemoSplit.tsx` (optional `aside`), `src/App.tsx` (route), `site.ts` (FAQs href), `demo/demo.test.tsx`

**Interfaces:**

- Produces: `demoPaths.faqs = "/virtual-pagibig/demo/faqs"`.
- Produces: `type Faq = { question: string; answer: string; list?: { ordered: boolean; items: string[] }; note?: string }` and `export const faqs: Faq[]` in `demo/faqs.ts`. Rendered in that order: `answer` paragraph, then the list (`<ol>` if `ordered`, else `<ul>`), then `note` paragraph.
- Produces: `DemoSplit({ children, aside }: { children: ReactNode; aside?: ReactNode })`; `aside` defaults to `<HeroPanel />`. Existing callers are unchanged.
- Produces: `ContactPanel()`: navy panel with the h2 "Questions? Contact us 24/7", the hotline (`contact.hotlineHref`, text `contact.hotline`), the email (`mailto:${contact.email}`), and the link "Chat with us on the Pag-IBIG Fund website" to `https://www.pagibigfund.gov.ph/`. All links `tone="inverse"`. Not `aria-hidden`; visible at every width.
- Produces: `Faqs()` page: `<BackToServices />`, h1 "Frequently asked questions", then one `<details>` per FAQ with the question in `<summary>`, inside `DemoSplit` with `aside={<ContactPanel />}`.

- [ ] **Step 1: Write the failing tests** in `demo/demo.test.tsx`, and replace the existing test `"links FAQs and Contact us in the header to the not-in-demo page"` with the first two below:

```tsx
it("opens the FAQs page from the header inside the app", async () => {
  renderDemo(demoPaths.home);
  const header = screen.getByRole("banner");
  const faqsLink = within(header).getByRole("link", { name: "FAQs" });
  expect(hrefOf(faqsLink)).toBe("/virtual-pagibig/demo/faqs");
  await userEvent.click(faqsLink);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Frequently asked questions");
});

it("still links Contact us in the header to the not-in-demo page", () => {
  renderDemo(demoPaths.home);
  const header = screen.getByRole("banner");
  expect(hrefOf(within(header).getByRole("link", { name: "Contact us" }))).toBe(
    demoPaths.notInDemo,
  );
  expect(hrefOf(within(header).getByRole("link", { name: "Log in" }))).toBe(demoPaths.logIn);
});

it("lists the ten questions in the original order, all closed", () => {
  renderDemo(demoPaths.faqs);
  const rows = main().querySelectorAll("details");
  expect([...rows].map((row) => row.querySelector("summary")?.textContent)).toEqual(
    faqs.map((faq) => faq.question),
  );
  expect(rows).toHaveLength(10);
  for (const row of rows) expect(row.open).toBe(false);
});

it("opens an answer when its question is clicked", async () => {
  renderDemo(demoPaths.faqs);
  const first = main().querySelector("details")!;
  await userEvent.click(within(first).getByText(faqs[0].question));
  expect(first.open).toBe(true);
});

it("shows the contact panel on the FAQs page", () => {
  renderDemo(demoPaths.faqs);
  const panel = screen.getByRole("heading", { name: "Questions? Contact us 24/7" }).parentElement!;
  expect(hrefOf(within(panel).getByRole("link", { name: "(02) 8724-4244" }))).toBe(
    "tel:+63287244244",
  );
  expect(hrefOf(within(panel).getByRole("link", { name: "contactus@pagibigfund.gov.ph" }))).toBe(
    "mailto:contactus@pagibigfund.gov.ph",
  );
  expect(
    hrefOf(within(panel).getByRole("link", { name: "Chat with us on the Pag-IBIG Fund website" })),
  ).toBe("https://www.pagibigfund.gov.ph/");
});

it("keeps the unofficial label and the way back on the FAQs page", () => {
  renderDemo(demoPaths.faqs);
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
  expect(hrefOf(screen.getByRole("link", { name: "All services" }))).toBe(demoPaths.home);
});
```

Import `faqs` from `./faqs.ts`. If `getByRole("heading", …).parentElement` isn't the panel in your markup, give the panel `aria-labelledby` on a `<section>` and query `getByRole("region", { name: "Questions? Contact us 24/7" })` instead.

- [ ] **Step 2: Run** `pnpm exec vp test src/concepts/virtual-pagibig/demo/demo.test.tsx`. Expected: FAIL, cannot resolve `./faqs.ts`.

- [ ] **Step 3: Implement.** Add `faqs` to `demoPaths`; add `<Route path="faqs" element={<Faqs />} />` before `:service` in `App.tsx`; set the header FAQs href to `demoPaths.faqs` in `site.ts` and update its comment (only Contact us opens the not-in-demo page now); add `aside` to `DemoSplit`; write `ContactPanel` and `Faqs` per Interfaces. Style the rows within the design system (e.g. a `border-b border-line` per row, `text-body` answers in `text-ink-muted`, a `ChevronDown` marker that rotates via `group-open:`). The `faqs` data, exactly:

| #   | question                                                        | answer                                                                                                                                                           | list                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | note                                                  |
| --- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 1   | What is Virtual Pag-IBIG?                                       | Pag-IBIG Fund's online service. Use Pag-IBIG services anytime, anywhere, on your phone or computer. A Pag-IBIG officer is also on chat to answer your questions. | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | It's like your own Pag-IBIG branch, open 24/7.        |
| 2   | What can I do on Virtual Pag-IBIG?                              | Without an account, you can:                                                                                                                                     | unordered: Register as a member and get your MID number · Open an MP2 savings account · Apply for a multi-purpose loan · Apply for a calamity loan, if your area is under a state of calamity · Start a housing loan application · Apply for a home equity appreciation loan · Check the status of a loan application · Top up your regular savings · Save in MP2 · Pay your housing, multi-purpose, calamity or home equity loan · Ask for interest rate repricing on your housing loan · Claim your savings: membership maturity, optional withdrawal, retirement at 65, or MP2 maturity · Chat with a Pag-IBIG officer, 24/7 | Create an account to do more.                         |
| 3   | What more can I do with an account?                             | With a Virtual Pag-IBIG account, you can also:                                                                                                                   | unordered: View your regular savings and the dividends earned · View your MP2 savings and the dividends earned · View your loan records: payments and balance for housing, multi-purpose or calamity loans · View your Loyalty Card Plus balance and transactions (for now, cards from Asia United Bank)                                                                                                                                                                                                                                                                                                                        | —                                                     |
| 4   | How do I open Virtual Pag-IBIG?                                 | Go to pagibigfund.gov.ph on your phone or computer and choose Virtual Pag-IBIG under For Members. Or go straight to pagibigfundservices.com/virtualpagibig.      | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | —                                                     |
| 5   | Can I use the services without an account?                      | Yes, most of them. To view your savings and loan records you need an account, which keeps your records safe.                                                     | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | —                                                     |
| 6   | How do I create an account?                                     | It's as easy as signing up for email or Facebook. On Virtual Pag-IBIG, choose Create account, then pick one of three ways:                                       | unordered: With your Pag-IBIG Loyalty Card Plus · Online, without a card · As an overseas Filipino worker (OFW)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | —                                                     |
| 7   | How do I create an account with my Loyalty Card Plus?           | This is the quickest way.                                                                                                                                        | ordered: Choose Loyalty Card Plus and enter your MID number, the bank that issued your card, and the last 4 digits of the card number. · Enter the one-time PIN (OTP) sent to your phone. · Enter your email and three security questions and answers, for when you forget your password. · Check your email for a confirmation and a temporary password. · Log in and set a new password.                                                                                                                                                                                                                                      | —                                                     |
| 8   | How do I create an account online, without a Loyalty Card Plus? | Choose Create and activate online, then:                                                                                                                         | ordered: Enter your MID number, full name, birthdate and mobile number. · Enter the one-time PIN (OTP) sent to your phone. · Enter your email, three security questions and answers, your mother's maiden name and your place of birth. · Upload a clear photo of your passport or two valid IDs, and a selfie holding them. · You'll get a text that your application was received, then another within a few days when your account is active.                                                                                                                                                                                | Change your temporary password as soon as you log in. |
| 9   | How do I create an account as an OFW?                           | Choose Account creation for OFWs, wherever you are in the world, then:                                                                                           | ordered: Enter your MID number, full name, birthdate and Philippine mobile number. · Enter the one-time PIN (OTP) sent to your phone. · Enter your country of assignment, email, three security questions and answers, your mother's maiden name and your place of birth. · Upload a clear photo of your passport or two valid IDs, and a selfie holding them. · You'll get a text that your application was received, then another within a few days when your account is active.                                                                                                                                              | Change your temporary password as soon as you log in. |
| 10  | Will Virtual Pag-IBIG get more services?                        | Yes. Pag-IBIG Fund keeps adding services to make Pag-IBIG easier to use online.                                                                                  | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | —                                                     |

(`·` separates list items; `—` means the field is omitted.)

- [ ] **Step 4: Run** `pnpm exec vp test` and `pnpm check`. Expected: all pass.
- [ ] **Step 5: Look at it.** `pnpm dev`, open `/virtual-pagibig/demo/faqs` at 1366px and at 390px: panel right of the questions on laptop, below them on phone; rows open and close.
- [ ] **Step 6: Commit** `Add the FAQs page to the demo`.
