import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it } from "vite-plus/test";
import { Button } from "./Button.tsx";

it("renders a button of type button by default", () => {
  render(<Button>Log in</Button>);
  expect(screen.getByRole("button", { name: "Log in" }).getAttribute("type")).toBe("button");
});

it("keeps an explicit submit type", () => {
  render(<Button type="submit">Send</Button>);
  expect(screen.getByRole("button", { name: "Send" }).getAttribute("type")).toBe("submit");
});

it("renders a link when given href", () => {
  render(<Button href="/register">Create account</Button>, { wrapper: MemoryRouter });
  expect(screen.getByRole("link", { name: "Create account" }).getAttribute("href")).toBe(
    "/register",
  );
});
