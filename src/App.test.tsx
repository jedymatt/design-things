import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { AppRoutes } from "./App.tsx";

it("lists the Virtual Pag-IBIG pages on the index", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { name: "Virtual Pag-IBIG" })).toBeTruthy();
  const hrefs = ["Design system", "Typography", "Example"].map((name) =>
    screen.getByRole("link", { name }).getAttribute("href"),
  );
  expect(hrefs).toEqual([
    "/virtual-pagibig/design-system",
    "/virtual-pagibig/typography",
    "/virtual-pagibig/example",
  ]);
});
