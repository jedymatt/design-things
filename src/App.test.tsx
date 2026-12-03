import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { AppRoutes } from "./App.tsx";

it("lists the Virtual Pag-IBIG concept on the index", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  const link = screen.getByRole("link", { name: /virtual pag-ibig/i });
  expect(link.getAttribute("href")).toBe("/virtual-pagibig/design-system");
});
