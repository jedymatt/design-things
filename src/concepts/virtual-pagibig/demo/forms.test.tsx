import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, expect, it } from "vite-plus/test";
import { AppRoutes } from "../../../App.tsx";
import { DISCLAIMER_STORAGE_KEY } from "../components/Disclaimer.tsx";
import { demoPaths } from "./paths.ts";
import { servicePath } from "./services.ts";

function renderDemo(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

const hrefOf = (element: HTMLElement) => element.getAttribute("href");
const main = () => screen.getByRole("main");

beforeEach(() => {
  sessionStorage.clear();
  sessionStorage.setItem(DISCLAIMER_STORAGE_KEY, "1");
});

it("shows the update records form with visible labels and the demo warning", () => {
  renderDemo(demoPaths.updateRecords);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Update your records");
  for (const label of [
    "What to change",
    "Pag-IBIG MID No.",
    "Last name",
    "First name",
    "Middle name (optional)",
    "Name extension (optional)",
    "Birthdate",
  ]) {
    expect(screen.getByLabelText(label)).toBeTruthy();
  }
  expect(screen.getByText(/Use made-up details/)).toBeTruthy();
  expect(hrefOf(screen.getByRole("link", { name: "Register as a member" }))).toBe(
    servicePath("be-a-member"),
  );
});

it("offers only the mobile number as a record to change", () => {
  renderDemo(demoPaths.updateRecords);
  const options = within(screen.getByLabelText("What to change")).getAllByRole("option");
  expect(options.map((option) => option.textContent)).toEqual(["Choose one", "Mobile number"]);
});

it("says nothing was sent when the record is validated", async () => {
  renderDemo(demoPaths.updateRecords);
  expect(screen.getByRole("status").textContent).toBe("");
  await userEvent.click(screen.getByRole("button", { name: "Validate your record" }));
  expect(screen.getByRole("status").textContent).toContain("nothing was sent");
});

it("shows the wrong-password message on every log in, saying the demo checks nothing", async () => {
  renderDemo(demoPaths.logIn);
  await userEvent.type(screen.getByLabelText("Email address"), "test@example.com");
  await userEvent.type(screen.getByLabelText("Password"), "secret{Enter}");
  const alert = screen.getByRole("alert");
  expect(alert.textContent).toContain("That email and password don't match.");
  expect(alert.textContent).toContain(
    "After a few more wrong tries, your account locks for a while.",
  );
  expect(alert.textContent).toContain("nothing was sent");
  expect(hrefOf(within(alert).getByRole("link", { name: "Reset your password" }))).toBe(
    demoPaths.resetPassword,
  );
  expect(document.activeElement).toBe(alert);
  expect((screen.getByLabelText("Email address") as HTMLInputElement).value).toBe(
    "test@example.com",
  );
  const password = screen.getByLabelText("Password") as HTMLInputElement;
  expect(password.value).toBe("");
  expect(password.getAttribute("aria-invalid")).toBe("true");
  const description = (password.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent ?? "")
    .join(" ");
  expect(description).toContain("Check your password and try again. Passwords are case-sensitive.");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Log in");
});

it("keeps one alert when Log in is pressed twice", async () => {
  renderDemo(demoPaths.logIn);
  const logIn = screen.getByRole("button", { name: "Log in" });
  await userEvent.click(logIn);
  await userEvent.click(logIn);
  const alerts = screen.getAllByRole("alert");
  expect(alerts).toHaveLength(1);
  expect(document.activeElement).toBe(alerts[0]);
});

it("gives the log in fields the phone keyboard they need", () => {
  renderDemo(demoPaths.logIn);
  const email = screen.getByLabelText("Email address");
  expect(email.getAttribute("type")).toBe("email");
  expect(email.getAttribute("inputmode")).toBe("email");
  expect(email.getAttribute("autocapitalize")).toBe("off");
  expect(email.getAttribute("spellcheck")).toBe("false");
});

it("tabs from Email to Log in in visual order", async () => {
  renderDemo(demoPaths.logIn);
  screen.getByLabelText("Email address").focus();
  const expected = [
    screen.getByRole("link", { name: "Forgot password?" }),
    screen.getByLabelText("Password"),
    screen.getByRole("button", { name: "Show password" }),
    screen.getByRole("button", { name: "Log in" }),
  ];
  for (const element of expected) {
    await userEvent.tab();
    expect(document.activeElement).toBe(element);
  }
});

it("says what logging in is for under the title", () => {
  renderDemo(demoPaths.logIn);
  expect(within(main()).getByText("See your savings, loans and contributions.")).toBeTruthy();
});

it.each([demoPaths.logIn, demoPaths.updateRecords, demoPaths.setPassword])(
  "keeps the browser from filling in real details on %s",
  (path) => {
    renderDemo(path);
    const controls = main().querySelectorAll("input, select");
    expect(controls.length).toBeGreaterThan(0);
    for (const control of controls) {
      // Browsers ignore "off" on passwords; "new-password" keeps saved ones from filling in.
      const expected = control.getAttribute("type") === "password" ? "new-password" : "off";
      expect(control.getAttribute("autocomplete")).toBe(expected);
    }
  },
);

it("hides the password as it's typed", () => {
  renderDemo(demoPaths.logIn);
  expect(screen.getByLabelText("Password").getAttribute("type")).toBe("password");
});

it("links the log in help to the new help pages and offers create account", () => {
  renderDemo(demoPaths.logIn);
  expect(hrefOf(screen.getByRole("link", { name: "Forgot password?" }))).toBe(
    demoPaths.resetPassword,
  );
  expect(hrefOf(screen.getByRole("link", { name: "Get help" }))).toBe(demoPaths.troubleLoggingIn);
  for (const name of ["First time logging in", "Unlock my account"]) {
    expect(screen.queryByRole("link", { name })).toBeNull();
  }
  expect(hrefOf(within(main()).getByRole("link", { name: "Create account" }))).toBe(
    demoPaths.createAccount,
  );
});

it("puts Forgot password? beside the Password label, outside it", () => {
  renderDemo(demoPaths.logIn);
  expect(screen.getByLabelText("Password").getAttribute("type")).toBe("password");
  const label = screen.getByText("Password", { selector: "label" });
  expect(label.querySelector("a")).toBeNull();
  expect(
    label.parentElement?.contains(screen.getByRole("link", { name: "Forgot password?" })),
  ).toBe(true);
});

it("says the log in is a demo in a quiet line under the title, not a warning box", () => {
  renderDemo(demoPaths.logIn);
  const line = screen.getByText(/Demo only: use made-up details/);
  expect(line.tagName).toBe("P");
  expect(screen.queryByText("Demo only", { exact: true })).toBeNull();
});

it("offers three ways to create an account", () => {
  renderDemo(demoPaths.createAccount);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Create your account");
  for (const name of ["Start with my card", "Start online", "Start as an OFW"]) {
    expect(hrefOf(screen.getByRole("link", { name }))).toBe(demoPaths.notInDemo);
  }
  expect(hrefOf(within(main()).getByRole("link", { name: "Log in" }))).toBe(demoPaths.logIn);
});

it("says nothing was sent even for a made-up email like juan", async () => {
  renderDemo(demoPaths.logIn);
  await userEvent.type(screen.getByLabelText("Email address"), "juan{Enter}");
  expect(screen.getByRole("alert").textContent).toContain("nothing was sent");
});

it("says why a made-up email is flagged instead of only turning it red", async () => {
  renderDemo(demoPaths.logIn);
  const email = screen.getByLabelText("Email address");
  await userEvent.type(email, "juan{Enter}");
  expect(email.getAttribute("aria-invalid")).toBe("true");
  const description = (email.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent ?? "")
    .join(" ");
  expect(description.trim()).not.toBe("");
});
