import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { AppRoutes } from "../../../App.tsx";
import { DISCLAIMER_STORAGE_KEY } from "../components/Disclaimer.tsx";
import { demoPaths } from "./paths.ts";

function renderDemo(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

const hrefOf = (element: HTMLElement) => element.getAttribute("href");
const main = () => screen.getByRole("main");
const h1 = () => screen.getByRole("heading", { level: 1 });

beforeEach(() => {
  sessionStorage.clear();
  sessionStorage.setItem(DISCLAIMER_STORAGE_KEY, "1");
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

async function sendFrom(path: string, email: string) {
  renderDemo(path);
  await userEvent.type(screen.getByLabelText("Email address"), `${email}{Enter}`);
}

it("asks for the email and names what Reset will send", () => {
  renderDemo(demoPaths.resetPassword);
  expect(h1().textContent).toBe("Reset your password");
  expect(screen.getByLabelText("Email address").tagName).toBe("INPUT");
  expect(screen.getByRole("button", { name: "Email me a temporary password" })).toBeTruthy();
  expect(hrefOf(screen.getByRole("link", { name: "← Trouble logging in" }))).toBe(
    demoPaths.troubleLoggingIn,
  );
  expect(hrefOf(screen.getByRole("link", { name: "Back to log in" }))).toBe(demoPaths.logIn);
  expect(screen.getByText(/Demo only: use made-up details/)).toBeTruthy();
});

it("asks for the email and names what Unlock will send", () => {
  renderDemo(demoPaths.unlockAccount);
  expect(h1().textContent).toBe("Unlock your account");
  expect(main().textContent).toContain("We'll email you a link to unlock it.");
  expect(screen.getByRole("button", { name: "Email me an unlock link" })).toBeTruthy();
});

it("goes from Reset to Check your email with the email masked", async () => {
  await sendFrom(demoPaths.resetPassword, "juan.delacruz@gmail.com");
  expect(h1().textContent).toBe("Check your email");
  expect(document.activeElement).toBe(h1());
  expect(main().textContent).toContain("We sent a temporary password to j•••••@gmail.com.");
  expect(main().textContent).toContain(
    "Demo only: nothing was emailed. This is what you'd see next.",
  );
  expect(hrefOf(screen.getByRole("link", { name: "I have it, set my password" }))).toBe(
    demoPaths.setPassword,
  );
});

it("says an unlock link was sent after Unlock", async () => {
  await sendFrom(demoPaths.unlockAccount, "juan.delacruz@gmail.com");
  expect(main().textContent).toContain("We sent an unlock link to j•••••@gmail.com.");
  expect(hrefOf(screen.getByRole("link", { name: "Back to log in" }))).toBe(demoPaths.logIn);
  expect(screen.queryByRole("link", { name: "I have it, set my password" })).toBeNull();
});

it('falls back to "your email" for a direct visit or a made-up email', async () => {
  renderDemo(demoPaths.checkEmail);
  expect(main().textContent).toContain("We sent a temporary password to your email.");
  cleanup();

  await sendFrom(demoPaths.resetPassword, "juan");
  expect(h1().textContent).toBe("Check your email");
  expect(main().textContent).toContain("We sent a temporary password to your email.");
});

it("lists what to expect without promising times", () => {
  renderDemo(demoPaths.checkEmail);
  for (const line of [
    "It can take a few minutes to arrive.",
    "Check your spam or promotions folder.",
    "It only works for a limited time, so use it soon.",
  ]) {
    expect(within(main()).getByText(line)).toBeTruthy();
  }
});

it("counts down before offering to send again", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) });
  renderDemo(demoPaths.checkEmail);
  expect(screen.getByText("Didn't get it? Send again in 0:45")).toBeTruthy();

  await act(() => vi.advanceTimersByTimeAsync(44_000));
  expect(screen.getByText("Didn't get it? Send again in 0:01")).toBeTruthy();
  await act(() => vi.advanceTimersByTimeAsync(1_000));
  await user.click(screen.getByRole("button", { name: "Send it again" }));

  expect(screen.getByRole("status").textContent).toContain("nothing was sent");
  expect(screen.getByText("Didn't get it? Send again in 0:45")).toBeTruthy();
});

it("stops the countdown when the page is left", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) });
  const error = vi.spyOn(console, "error");
  renderDemo(demoPaths.checkEmail);
  await user.click(screen.getByRole("link", { name: "Back to log in" }));
  expect(h1().textContent).toBe("Log in");
  await act(() => vi.advanceTimersByTimeAsync(60_000));
  expect(error).not.toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

it("offers three ways back in, forgot password chosen first", () => {
  renderDemo(demoPaths.troubleLoggingIn);
  expect(h1().textContent).toBe("Trouble logging in?");
  expect(
    within(main()).getByText("Choose what's happening and we'll help you get back in."),
  ).toBeTruthy();
  const choices = [
    ["I forgot my password", "We'll email you a temporary password."],
    ["I have a temporary password", "Set your own password to finish setting up your account."],
    [
      "My account is locked",
      "This happens after too many wrong tries. We'll email you how to unlock it.",
    ],
  ];
  for (const [name, description] of choices) {
    const radio = screen.getByRole("radio", { name });
    expect(radio.getAttribute("aria-checked")).toBe(String(name === "I forgot my password"));
    const describedBy = (radio.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent ?? "")
      .join(" ");
    expect(describedBy).toContain(description);
  }
  expect(hrefOf(screen.getByRole("link", { name: "← Back to log in" }))).toBe(demoPaths.logIn);
});

it.each([
  ["I forgot my password", "Reset your password"],
  ["I have a temporary password", "Set your password"],
  ["My account is locked", "Unlock your account"],
])("continues from %s to %s", async (choice, title) => {
  renderDemo(demoPaths.troubleLoggingIn);
  await userEvent.click(screen.getByRole("radio", { name: choice }));
  await userEvent.click(screen.getByRole("button", { name: "Continue" }));
  expect(h1().textContent).toBe(title);
});

it("offers the hotline if the email is lost", () => {
  renderDemo(demoPaths.troubleLoggingIn);
  expect(main().textContent).toContain(
    "Can't open your email anymore? Call (02) 8724-4244 and we'll help you change it.",
  );
  expect(hrefOf(within(main()).getByRole("link", { name: "(02) 8724-4244" }))).toBe(
    "tel:+63287244244",
  );
});

it("keeps the hotline number on one line", () => {
  renderDemo(demoPaths.troubleLoggingIn);
  const hotline = within(main()).getByRole("link", { name: "(02) 8724-4244" });
  expect(hotline.className).toContain("whitespace-nowrap");
});

const descriptionOf = (element: HTMLElement) =>
  (element.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent ?? "")
    .join(" ");

it("explains the temporary password and asks for a new one", () => {
  renderDemo(demoPaths.setPassword);
  expect(h1().textContent).toBe("Set your password");
  expect(main().textContent).toContain(
    "Use the temporary password from your email, then choose your own. You'll use it every time you log in.",
  );
  expect(screen.getByLabelText("Email address").tagName).toBe("INPUT");
  expect(descriptionOf(screen.getByLabelText("Temporary password"))).toContain(
    "From the email we sent you",
  );
  expect(screen.getByLabelText("New password").tagName).toBe("INPUT");
  expect(screen.queryByLabelText(/confirm/i)).toBeNull();
  expect(screen.getByRole("button", { name: "Set password and log in" })).toBeTruthy();
  expect(screen.getByText(/Demo only: use made-up details/)).toBeTruthy();
});

it("ticks each password rule as it's typed", async () => {
  renderDemo(demoPaths.setPassword);
  const input = screen.getByLabelText("New password");
  const item = (label: string) => screen.getByText(label).closest("li")!;
  const labels = ["8 or more characters", "A capital letter", "A small letter", "A number"];
  const list = item(labels[0]!).closest("ul")!;
  expect((input.getAttribute("aria-describedby") ?? "").split(" ")).toContain(list.id);

  await userEvent.type(input, "Abc");
  const done = () => labels.filter((label) => item(label).textContent?.includes("done"));
  expect(done()).toEqual(["A capital letter", "A small letter"]);

  await userEvent.type(input, "defg1");
  expect(done()).toEqual(labels);
});

it("fills in the email from Reset and locks it", async () => {
  await sendFrom(demoPaths.resetPassword, "juan.delacruz@gmail.com");
  await userEvent.click(screen.getByRole("link", { name: "I have it, set my password" }));
  const email = screen.getByLabelText("Email address") as HTMLInputElement;
  expect(email.value).toBe("juan.delacruz@gmail.com");
  expect(email.readOnly).toBe(true);
});

it("leaves the email editable on a direct visit", () => {
  renderDemo(demoPaths.setPassword);
  const email = screen.getByLabelText("Email address") as HTMLInputElement;
  expect(email.value).toBe("");
  expect(email.readOnly).toBe(false);
});

it("leaves a made-up email from Reset editable", async () => {
  await sendFrom(demoPaths.resetPassword, "juan");
  await userEvent.click(screen.getByRole("link", { name: "I have it, set my password" }));
  expect((screen.getByLabelText("Email address") as HTMLInputElement).readOnly).toBe(false);
});

it("ends at the not-in-demo page", async () => {
  renderDemo(demoPaths.setPassword);
  await userEvent.click(screen.getByRole("button", { name: "Set password and log in" }));
  expect(h1().textContent).toBe("This part isn’t in the demo");
});

it('falls back to "your email" when Reset is sent empty', async () => {
  renderDemo(demoPaths.resetPassword);
  await userEvent.click(screen.getByRole("button", { name: "Email me a temporary password" }));
  expect(main().textContent).toContain("We sent a temporary password to your email.");
});

it("keeps focus and speaks again on every resend", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) });
  renderDemo(demoPaths.checkEmail);
  await act(() => vi.advanceTimersByTimeAsync(45_000));
  screen.getByRole("button", { name: "Send it again" }).focus();
  await user.keyboard("{Enter}");
  expect(document.activeElement).not.toBe(document.body);
  expect(document.activeElement?.textContent).toContain("Send again in 0:45");
  const first = screen.getByRole("status").firstElementChild;

  await act(() => vi.advanceTimersByTimeAsync(45_000));
  await user.click(screen.getByRole("button", { name: "Send it again" }));
  const second = screen.getByRole("status").firstElementChild;
  expect(second?.textContent).toContain("nothing was sent");
  expect(second).not.toBe(first);
});

it("says nothing was emailed after the title, where focus lands", () => {
  renderDemo(demoPaths.checkEmail);
  const line = screen.getByText("Demo only: nothing was emailed. This is what you'd see next.");
  expect(h1().compareDocumentPosition(line) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it("names each Show button after its field", () => {
  renderDemo(demoPaths.setPassword);
  expect(screen.getByRole("button", { name: "Show temporary password" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Show new password" })).toBeTruthy();
});
