import { render, screen } from "@testing-library/react";
import { expect, it } from "vite-plus/test";
import { Footer } from "./Footer.tsx";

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
