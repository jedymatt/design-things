import { render, screen } from "@testing-library/react";
import { expect, it } from "vite-plus/test";
import { Select } from "./Select.tsx";
import { TextField } from "./TextField.tsx";

it("labels the input", () => {
  render(<TextField label="Pag-IBIG MID No." />);
  expect(screen.getByLabelText("Pag-IBIG MID No.").tagName).toBe("INPUT");
});

it("describes the input with hint then error, and marks it invalid", () => {
  render(
    <TextField
      label="Pag-IBIG MID No."
      hint="12 digits"
      error="Enter all 12 digits of your MID number"
    />,
  );
  const input = screen.getByLabelText("Pag-IBIG MID No.");
  const ids = input.getAttribute("aria-describedby")!.split(" ");
  expect(ids.map((id) => document.getElementById(id)!.textContent)).toEqual([
    "12 digits",
    "Enter all 12 digits of your MID number",
  ]);
  expect(input.getAttribute("aria-invalid")).toBe("true");
});

it("has no description or invalid state without hint or error", () => {
  render(<TextField label="Email" />);
  const input = screen.getByLabelText("Email");
  expect(input.hasAttribute("aria-describedby")).toBe(false);
  expect(input.hasAttribute("aria-invalid")).toBe(false);
});

it("labels the select the same way", () => {
  render(
    <Select label="Change type" error="Choose what to change">
      <option>Mobile number</option>
    </Select>,
  );
  expect(screen.getByLabelText("Change type").getAttribute("aria-invalid")).toBe("true");
});
