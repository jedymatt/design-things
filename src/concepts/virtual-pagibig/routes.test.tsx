import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, expect, it } from "vite-plus/test";
import { AppRoutes } from "../../App.tsx";
import { colourTokens } from "./tokens.ts";

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

// The demo opens its disclaimer as a modal, which hides the page from the accessibility tree.
// The demo chrome carries this link in the header and again in the footer.
const pagibigHeaderLink = () =>
  screen.queryAllByRole("link", { name: "Pag-IBIG Fund website", hidden: true })[0] ?? null;

beforeEach(() => sessionStorage.clear());

// jsdom does not apply theme.css, so these check structure only; values are checked by eye.
it("shows every colour token on the design system docs page", () => {
  renderAt("/virtual-pagibig/design-system");
  expect(colourTokens).toHaveLength(16);
  for (const token of colourTokens) {
    expect(screen.getByText(token.name, { selector: "code" })).toBeTruthy();
  }
});

it("keeps the docs pages out of the Pag-IBIG app chrome", () => {
  renderAt("/virtual-pagibig/typography");
  expect(pagibigHeaderLink()).toBeNull();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("shows the five type sizes on the typography docs page", () => {
  renderAt("/virtual-pagibig/typography");
  expect(screen.getByRole("heading", { level: 1, name: "Typography" })).toBeTruthy();
  for (const name of ["title", "heading", "subhead", "body", "label"]) {
    expect(screen.getByText(name, { selector: "code" })).toBeTruthy();
  }
});

it("links the docs pages and the demo from the docs nav", () => {
  renderAt("/virtual-pagibig/typography");
  const nav = screen.getByRole("navigation", { name: "Concept pages" });
  expect(nav.querySelector('[aria-current="page"]')?.textContent).toBe("Typography");
  expect([...nav.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
    "/virtual-pagibig/design-system",
    "/virtual-pagibig/typography",
    "/virtual-pagibig/components",
    "/virtual-pagibig/demo",
  ]);
});

it("opens the demo from the docs nav in a new tab, and says so", () => {
  renderAt("/virtual-pagibig/typography");
  const nav = screen.getByRole("navigation", { name: "Concept pages" });
  const demo = within(nav).getByRole("link", { name: /^Demo/ });
  expect(demo.getAttribute("target")).toBe("_blank");
  expect(demo.textContent).toContain("opens in a new tab");
  const typography = within(nav).getByRole("link", { name: "Typography" });
  expect(typography.getAttribute("target")).toBeNull();
});

// A scroll container clips the links' focus ring; the nav wraps instead.
it("lets the docs nav wrap rather than scroll", () => {
  renderAt("/virtual-pagibig/typography");
  const nav = screen.getByRole("navigation", { name: "Concept pages" });
  const list = within(nav).getByRole("list");
  expect(list.className).toContain("flex-wrap");
  expect(list.className).not.toContain("overflow");
});

it("shows hover, pressed, focus and disabled states statically on the components page", () => {
  renderAt("/virtual-pagibig/components");
  const buttons = screen.getByRole("region", { name: "Buttons" });
  for (const state of ["Default", "Hover", "Pressed", "Focus", "Disabled"]) {
    expect(within(buttons).getAllByText(state).length).toBeGreaterThan(0);
  }
  expect(within(screen.getByRole("region", { name: "Link" })).getByText("Focus")).toBeTruthy();
  expect(
    within(screen.getByRole("region", { name: "Text field" })).getByText("Focus"),
  ).toBeTruthy();
});

it("shows the components on their own docs page", () => {
  renderAt("/virtual-pagibig/components");
  expect(screen.getByRole("heading", { level: 1, name: "Components" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Task list" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Show the disclaimer" })).toBeTruthy();
  expect(pagibigHeaderLink()).toBeNull();
});

it("keeps components off the design system page", () => {
  renderAt("/virtual-pagibig/design-system");
  expect(screen.queryByRole("heading", { name: "Task list" })).toBeNull();
});

it("runs the demo inside the Pag-IBIG chrome, with the disclaimer", () => {
  renderAt("/virtual-pagibig/demo");
  expect(
    screen.getByRole("heading", {
      name: "Pay, apply and check your Pag-IBIG records online",
      hidden: true,
    }),
  ).toBeTruthy();
  expect(pagibigHeaderLink()).toBeTruthy();
  expect(screen.getByRole("dialog")).toBeTruthy();
  expect(screen.queryByRole("navigation", { name: "Concept pages", hidden: true })).toBeNull();
});

it.each(["/virtual-pagibig/demo/log-in", "/virtual-pagibig/demo/create-account"])(
  "shows the disclaimer on the auth page %s too",
  (path) => {
    renderAt(path);
    expect(screen.getByRole("dialog")).toBeTruthy();
  },
);
