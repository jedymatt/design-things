import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { DISCLAIMER_STORAGE_KEY, Disclaimer } from "./Disclaimer.tsx";

const dialog = () => screen.queryByRole("dialog");

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.restoreAllMocks());

it("opens on a first visit", () => {
  render(<Disclaimer />);
  expect(dialog()).not.toBeNull();
  expect(
    screen.getByRole("dialog", { name: "This is not the official Virtual Pag-IBIG" }),
  ).toBeTruthy();
});

it("closes on 'I understand' and stays closed for the session", async () => {
  const { unmount } = render(<Disclaimer />);
  await userEvent.click(screen.getByRole("button", { name: "I understand" }));
  expect(dialog()).toBeNull();
  expect(sessionStorage.getItem(DISCLAIMER_STORAGE_KEY)).toBe("1");
  unmount();
  render(<Disclaimer />);
  expect(dialog()).toBeNull();
});

it("still opens and closes when storage throws", async () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  render(<Disclaimer />);
  expect(dialog()).not.toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "I understand" }));
  expect(dialog()).toBeNull();
});

it("opens once under StrictMode without throwing", () => {
  render(
    <StrictMode>
      <Disclaimer />
    </StrictMode>,
  );
  expect(screen.getAllByRole("dialog")).toHaveLength(1);
  expect(dialog()).not.toBeNull();
});

it("counts Escape as acknowledging it", async () => {
  render(<Disclaimer />);
  await userEvent.keyboard("{Escape}");
  expect(sessionStorage.getItem(DISCLAIMER_STORAGE_KEY)).toBe("1");
  expect(dialog()).toBeNull();
});

it("stays open on a click outside it", async () => {
  render(<Disclaimer />);
  await userEvent.click(document.body);
  expect(dialog()).not.toBeNull();
});

it("links to the real site", () => {
  render(<Disclaimer />);
  expect(
    screen.getByRole("link", { name: "Go to the real Virtual Pag-IBIG" }).getAttribute("href"),
  ).toBe("https://www.pagibigfundservices.com/virtualpagibig/");
});

it("scrolls inside itself when the screen is too short to show it whole", () => {
  render(<Disclaimer />);
  const popup = screen.getByRole("dialog");
  expect(popup.className).toContain("max-h-[calc(100dvh-2rem)]");
  expect(popup.className).toContain("overflow-y-auto");
});
