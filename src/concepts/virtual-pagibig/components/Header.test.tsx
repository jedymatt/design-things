import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { Header } from "./Header.tsx";

it("always shows the unofficial label and the log in action", () => {
  render(<Header homeHref="/virtual-pagibig/demo" links={[]} loginHref="#log-in" />, {
    wrapper: MemoryRouter,
  });
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Log in" }).getAttribute("href")).toBe("#log-in");
});

it("shows at most three header links", () => {
  const links = ["A", "B", "C", "D"].map((label) => ({ label, href: `#${label}` }));
  render(<Header homeHref="/virtual-pagibig/demo" links={links} loginHref="#log-in" />, {
    wrapper: MemoryRouter,
  });
  expect(screen.getByRole("link", { name: "C" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "D" })).toBeNull();
});

it("links the logo to the demo's home", () => {
  render(<Header homeHref="/virtual-pagibig/demo" links={[]} loginHref="#log-in" />, {
    wrapper: MemoryRouter,
  });
  expect(screen.getByRole("link", { name: /virtual pag-ibig/i }).getAttribute("href")).toBe(
    "/virtual-pagibig/demo",
  );
});
