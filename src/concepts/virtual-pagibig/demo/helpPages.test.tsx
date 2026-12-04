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
