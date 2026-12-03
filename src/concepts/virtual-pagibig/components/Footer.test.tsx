import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vite-plus/test";
import { Footer } from "./Footer.tsx";

afterEach(() => vi.restoreAllMocks());

it("marks itself as an inverse surface so focus rings turn white", () => {
  const { container } = render(<Footer groups={[]} />);
  expect(container.querySelector("footer")!.getAttribute("data-tone")).toBe("inverse");
});

it("carries the unofficial line", () => {
  render(<Footer groups={[]} />);
  expect(screen.getByText(/not connected to pag-ibig fund/i)).toBeTruthy();
});

it("lists each group's links under its title", () => {
  render(
    <Footer groups={[{ title: "Savings", links: [{ label: "MP2 savings", href: "#mp2" }] }]} />,
  );
  expect(screen.getByRole("heading", { name: "Savings" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "MP2 savings" }).getAttribute("href")).toBe("#mp2");
});

it("titles its sections as h2, the level under the page's h1", () => {
  render(<Footer groups={[{ title: "Savings", links: [] }]} />);
  expect(screen.getByRole("heading", { level: 2, name: "Need help?" })).toBeTruthy();
  expect(screen.getByRole("heading", { level: 2, name: "Savings" })).toBeTruthy();
});

it("lists two links to the same address without a React key clash", () => {
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  const links = [
    { label: "FAQs", href: "/not-in-demo" },
    { label: "Contact us", href: "/not-in-demo" },
  ];
  render(<Footer groups={[{ title: "Help", links }]} />, { wrapper: MemoryRouter });
  expect(error).not.toHaveBeenCalled();
});
