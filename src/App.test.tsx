import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { AppRoutes } from "./App.tsx";

it("lists the Virtual Pag-IBIG demo and docs on the index", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { name: "Virtual Pag-IBIG" })).toBeTruthy();
  const hrefs = ["Demo", "Design system", "Typography", "Components"].map((name) =>
    screen.getByRole("link", { name }).getAttribute("href"),
  );
  expect(hrefs).toEqual([
    "/virtual-pagibig/demo",
    "/virtual-pagibig/design-system",
    "/virtual-pagibig/typography",
    "/virtual-pagibig/components",
  ]);
});
