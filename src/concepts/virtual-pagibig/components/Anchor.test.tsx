import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { expect, it } from "vite-plus/test";
import { Anchor } from "./Anchor.tsx";

it("changes page inside the app for a path", async () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<Anchor href="/next">Next</Anchor>} />
        <Route path="/next" element={<p>Next page</p>} />
      </Routes>
    </MemoryRouter>,
  );
  await userEvent.click(screen.getByRole("link", { name: "Next" }));
  expect(screen.getByText("Next page")).toBeTruthy();
});

// Rendered with no router: a router link would throw, so passing proves a plain <a>.
it("renders a plain link for external, protocol-relative, hash, mail and phone hrefs", () => {
  for (const href of [
    "https://example.com",
    "//example.com",
    "#top",
    "mailto:a@example.com",
    "tel:+63287244244",
  ]) {
    render(<Anchor href={href}>x</Anchor>);
    expect(screen.getByRole("link", { name: "x" }).getAttribute("href")).toBe(href);
    cleanup();
  }
});
