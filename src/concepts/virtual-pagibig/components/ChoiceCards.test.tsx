import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vite-plus/test";
import { ChoiceCards } from "./ChoiceCards.tsx";

const options = [
  { value: "forgot", title: "I forgot my password", description: "We'll email you one." },
  { value: "temporary", title: "I have a temporary password", description: "Set your own." },
  { value: "locked", title: "My account is locked", description: "We'll email you how." },
] as const;

type Choice = (typeof options)[number]["value"];

function renderCards(onValueChange = vi.fn()) {
  render(
    <ChoiceCards<Choice>
      legend="What's happening?"
      options={[...options]}
      value="forgot"
      onValueChange={onValueChange}
    />,
  );
  return onValueChange;
}

it("groups the cards under the legend as radios", () => {
  renderCards();
  expect(screen.getByRole("radiogroup", { name: "What's happening?" })).toBeTruthy();
  const radios = screen.getAllByRole("radio");
  expect(radios).toHaveLength(3);
  for (const option of options) {
    const radio = screen.getByRole("radio", { name: option.title });
    expect(radio.getAttribute("aria-checked")).toBe(option.value === "forgot" ? "true" : "false");
    const description = (radio.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent ?? "")
      .join(" ");
    expect(description).toContain(option.description);
  }
});

it("moves the choice with the arrow keys", async () => {
  const onValueChange = renderCards();
  screen.getByRole("radio", { name: "I forgot my password" }).focus();
  await userEvent.keyboard("{ArrowDown}");
  expect(onValueChange).toHaveBeenCalled();
  expect(onValueChange.mock.calls[0]?.[0]).toBe("temporary");
});
