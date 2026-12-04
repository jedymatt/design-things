import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vite-plus/test";
import { Header } from "./Header.tsx";

afterEach(() => vi.restoreAllMocks());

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

it("lists two links to the same address without a React key clash", () => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  const links = [
    { label: "FAQs", href: "/not-in-demo" },
    { label: "Contact us", href: "/not-in-demo" },
  ];
  render(<Header homeHref="/virtual-pagibig/demo" links={links} loginHref="#log-in" />, {
    wrapper: MemoryRouter,
  });
  expect(error).not.toHaveBeenCalled();
});

it("shows only the logo when it has no links and no log in action", () => {
  render(<Header homeHref="/virtual-pagibig/demo" />, { wrapper: MemoryRouter });
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.queryByRole("navigation")).toBeNull();
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
});
