import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vite-plus/test";
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "./Accordion.tsx";

function Example(props: { multiple?: boolean; headingLevel?: 2 | 3 }) {
  return (
    <Accordion multiple={props.multiple}>
      <AccordionItem>
        <AccordionTrigger headingLevel={props.headingLevel}>
          What is Virtual Pag-IBIG?
        </AccordionTrigger>
        <AccordionPanel>Pag-IBIG Fund’s online service.</AccordionPanel>
      </AccordionItem>
      <AccordionItem>
        <AccordionTrigger headingLevel={props.headingLevel}>
          How do I create an account?
        </AccordionTrigger>
        <AccordionPanel>Choose Create account.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

it("names each row's button by its title, all closed, under Base UI's level-3 heading", () => {
  render(<Example />);
  const buttons = screen.getAllByRole("button");
  expect(buttons.map((button) => button.textContent)).toEqual([
    "What is Virtual Pag-IBIG?",
    "How do I create an account?",
  ]);
  for (const button of buttons) expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
});

it("uses the heading level it is given", () => {
  render(<Example headingLevel={2} />);
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(2);
});

it("opens a row on click and, with multiple, keeps the others open", async () => {
  render(<Example multiple />);
  const [first, second] = screen.getAllByRole("button");
  await userEvent.click(first);
  await userEvent.click(second);
  expect(first.getAttribute("aria-expanded")).toBe("true");
  expect(second.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("Pag-IBIG Fund’s online service.")).toBeTruthy();
});

it("keeps closed answers in the page so find in page can open them", () => {
  render(<Example />);
  const answer = screen.getByText("Choose Create account.");
  expect(answer.closest("[hidden]")?.getAttribute("hidden")).toBe("until-found");
});
