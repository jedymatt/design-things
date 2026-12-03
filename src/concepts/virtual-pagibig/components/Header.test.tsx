import { render, screen } from "@testing-library/react";
import { expect, it } from "vite-plus/test";
import { Header } from "./Header.tsx";

it("always shows the unofficial label and the log in action", () => {
  render(<Header links={[]} loginHref="#log-in" />);
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Log in" }).getAttribute("href")).toBe("#log-in");
});

it("shows at most three header links", () => {
  const links = ["A", "B", "C", "D"].map((label) => ({ label, href: `#${label}` }));
  render(<Header links={links} loginHref="#log-in" />);
  expect(screen.getByRole("link", { name: "C" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "D" })).toBeNull();
});
