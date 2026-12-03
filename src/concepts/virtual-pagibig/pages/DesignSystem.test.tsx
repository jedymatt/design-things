import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { AppRoutes } from "../../../App.tsx";
import { colourTokens } from "../tokens.ts";

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

// jsdom does not apply theme.css, so these check structure only; values are checked by eye.
it("shows every colour token on the design system page", () => {
  renderAt("/virtual-pagibig/design-system");
  expect(colourTokens).toHaveLength(16);
  for (const token of colourTokens) {
    expect(screen.getByText(token.name, { selector: "code" })).toBeTruthy();
  }
});

it("shows the five type sizes on the typography page", () => {
  renderAt("/virtual-pagibig/typography");
  expect(screen.getByRole("heading", { level: 1, name: "Typography" })).toBeTruthy();
  for (const name of ["title", "heading", "subhead", "body", "label"]) {
    expect(screen.getByText(name, { selector: "code" })).toBeTruthy();
  }
});

it("rebuilds the picked mockup on the example page", () => {
  renderAt("/virtual-pagibig/example");
  expect(
    screen.getByRole("heading", { name: "Pay, apply and check your Pag-IBIG records online" }),
  ).toBeTruthy();
  expect(screen.getByLabelText("Pag-IBIG MID No.")).toBeTruthy();
});

it("links the three pages to each other", () => {
  renderAt("/virtual-pagibig/typography");
  const nav = screen.getByRole("navigation", { name: "Concept pages" });
  const current = nav.querySelector('[aria-current="page"]');
  expect(current?.textContent).toBe("Typography");
  expect(nav.querySelectorAll("a")).toHaveLength(3);
});
