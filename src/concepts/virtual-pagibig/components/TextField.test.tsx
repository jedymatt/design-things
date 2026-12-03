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

// jsdom has no layout: the overflow at 320px is checked in the browser; this pins the fix.
it("lets a long word in a hint or an error wrap instead of widening the page", () => {
  render(
    <TextField
      label="Email address"
      hint="juan.delacruz.santos.reyes@pagibigfundservices.com.ph"
      error="juan.delacruz.santos.reyes@pagibigfundservices.com.ph is not valid"
    />,
  );
  const input = screen.getByLabelText("Email address");
  const [hintId, errorId] = (input.getAttribute("aria-describedby") ?? "").split(" ");
  expect(document.getElementById(hintId)?.className).toContain("break-words");
  // The error is a grid whose text column can shrink below its longest word.
  expect(document.getElementById(errorId)?.className).toContain("break-words");
  expect(document.getElementById(errorId)?.className).toContain("minmax(0,1fr)");
});

it.each([
  [
    "text field",
    () => <TextField label="Mobile number" hint="11 digits" aria-describedby="extra" />,
  ],
  [
    "select",
    () => (
      <Select label="Mobile number" hint="11 digits" aria-describedby="extra">
        <option>One</option>
      </Select>
    ),
  ],
])("keeps a caller's own aria-describedby alongside the hint on a %s", (_, field) => {
  render(field());
  const ids = (screen.getByLabelText("Mobile number").getAttribute("aria-describedby") ?? "").split(
    " ",
  );
  expect(ids).toContain("extra");
  expect(ids.map((id) => document.getElementById(id)?.textContent)).toContain("11 digits");
});
