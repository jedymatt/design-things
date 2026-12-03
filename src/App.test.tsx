import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { AppRoutes } from "./App.tsx";

it("links each concept once, to its design system", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  const links = screen.getAllByRole("link");
  expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
    ["Virtual Pag-IBIG", "/virtual-pagibig/design-system"],
  ]);
});

it("sends the concept's root to its design system", () => {
  render(
    <MemoryRouter initialEntries={["/virtual-pagibig"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1, name: "Design system" })).toBeTruthy();
});

it("shows a breadcrumb back to the front page on the docs pages", () => {
  render(
    <MemoryRouter initialEntries={["/virtual-pagibig/typography"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  const crumbs = within(screen.getByRole("navigation", { name: "Breadcrumb" })).getAllByRole(
    "link",
  );
  expect(crumbs.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
    ["Design Things", "/"],
    ["Virtual Pag-IBIG Redesign", "/virtual-pagibig/design-system"],
  ]);
});
