import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { DISCLAIMER_STORAGE_KEY, Disclaimer } from "./Disclaimer.tsx";

const dialog = () => document.querySelector("dialog")!;

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.restoreAllMocks());

it("opens on a first visit", () => {
  render(<Disclaimer />);
  expect(dialog().open).toBe(true);
  expect(
    screen.getByRole("dialog", { name: "This is not the official Virtual Pag-IBIG" }),
  ).toBeTruthy();
});

it("closes on 'I understand' and stays closed for the session", async () => {
  const { unmount } = render(<Disclaimer />);
  await userEvent.click(screen.getByRole("button", { name: "I understand" }));
  expect(dialog().open).toBe(false);
  expect(sessionStorage.getItem(DISCLAIMER_STORAGE_KEY)).toBe("1");
  unmount();
  render(<Disclaimer />);
  expect(dialog().open).toBe(false);
});

it("still opens and closes when storage throws", async () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  render(<Disclaimer />);
  expect(dialog().open).toBe(true);
  await userEvent.click(screen.getByRole("button", { name: "I understand" }));
  expect(dialog().open).toBe(false);
});

it("opens once under StrictMode without throwing", () => {
  render(
    <StrictMode>
      <Disclaimer />
    </StrictMode>,
  );
  expect(document.querySelectorAll("dialog")).toHaveLength(1);
  expect(dialog().open).toBe(true);
});

it("counts Escape as acknowledging it", () => {
  render(<Disclaimer />);
  dialog().close(); // what the browser does on Escape
  expect(sessionStorage.getItem(DISCLAIMER_STORAGE_KEY)).toBe("1");
});

it("links to the real site", () => {
  render(<Disclaimer />);
  expect(
    screen.getByRole("link", { name: "Go to the real Virtual Pag-IBIG" }).getAttribute("href"),
  ).toBe("https://www.pagibigfundservices.com/virtualpagibig/");
});
