import { expect, it } from "vite-plus/test";
import { contrastRatio } from "./contrast.ts";

it("matches WCAG ratios for the palette", () => {
  expect(contrastRatio("#14213D", "#FFFFFF")).toBeCloseTo(15.97, 2);
  expect(contrastRatio("#1F3F7F", "#FFFFFF")).toBeCloseTo(10.12, 2);
  expect(contrastRatio("#7A8598", "#FFFFFF")).toBeCloseTo(3.73, 2);
  expect(contrastRatio("#4B5567", "#F4F6F9")).toBeCloseTo(6.94, 2);
});

it("is symmetric", () => {
  expect(contrastRatio("#FFFFFF", "#14213D")).toBeCloseTo(contrastRatio("#14213D", "#FFFFFF"), 10);
});

it("accepts lowercase hex", () => {
  expect(contrastRatio("#14213d", "#ffffff")).toBeCloseTo(15.97, 2);
});

it("rejects non-hex input", () => {
  expect(() => contrastRatio("navy", "#FFFFFF")).toThrow();
});
