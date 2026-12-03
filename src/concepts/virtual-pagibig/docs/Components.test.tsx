import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { Components } from "./Components.tsx";

it("writes every field label without stray spaces", () => {
  const { container } = render(<Components />, { wrapper: MemoryRouter });
  const labels = [...container.querySelectorAll("label")].map((label) => label.textContent ?? "");
  expect(labels.length).toBeGreaterThan(0);
  for (const label of labels) expect(label).toBe(label.trim());
});
