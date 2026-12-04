import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { Components } from "./Components.tsx";

it("writes every field label without stray spaces", () => {
  const { container } = render(<Components />, { wrapper: MemoryRouter });
  const labels = [...container.querySelectorAll("label")].map((label) => label.textContent ?? "");
  expect(labels.length).toBeGreaterThan(0);
  for (const label of labels) expect(label).toBe(label.trim());
});

it("shows the accordion among the components", () => {
  render(<Components />, { wrapper: MemoryRouter });
  expect(screen.getByRole("heading", { level: 2, name: "Accordion" })).toBeTruthy();
  expect(screen.getAllByRole("button", { expanded: false }).length).toBeGreaterThan(0);
});
