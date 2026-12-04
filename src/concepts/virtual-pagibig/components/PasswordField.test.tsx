import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vite-plus/test";
import { PasswordField } from "./PasswordField.tsx";

it("hides the password until Show is pressed", async () => {
  const user = userEvent.setup();
  render(<PasswordField label="Password" />);
  const input = screen.getByLabelText("Password");
  expect(input.getAttribute("type")).toBe("password");

  await user.click(screen.getByRole("button", { name: "Show password" }));
  expect(input.getAttribute("type")).toBe("text");
  const hide = screen.getByRole("button", { name: "Hide password" });
  expect(hide.textContent).toBe("Hide");

  await user.click(hide);
  expect(input.getAttribute("type")).toBe("password");
});

it("keeps focus on the button and autofill off while toggling", async () => {
  const user = userEvent.setup();
  render(<PasswordField label="Password" />);
  const input = screen.getByLabelText("Password");
  expect(input.getAttribute("autocomplete")).toBe("new-password");

  const button = screen.getByRole("button", { name: "Show password" });
  await user.click(button);
  expect(document.activeElement).toBe(button);
  expect(input.getAttribute("autocomplete")).toBe("new-password");
});

it("keeps the label tied to the input", async () => {
  const user = userEvent.setup();
  render(<PasswordField label="Password" />);
  const input = screen.getByLabelText("Password");
  expect(input.tagName).toBe("INPUT");

  await user.click(screen.getByRole("button", { name: "Show password" }));
  expect(screen.getByLabelText("Password")).toBe(input);
});
