import { expect, it } from "vite-plus/test";
import { cn } from "./cn.ts";

it("keeps a theme type size beside a text colour", () => {
  expect(cn("text-title", "text-ink")).toBe("text-title text-ink");
  expect(cn("text-label text-ink-muted")).toBe("text-label text-ink-muted");
});

it("lets a later theme type size replace an earlier one", () => {
  expect(cn("text-body", "text-label")).toBe("text-label");
});

it("lets a later theme radius replace an earlier one", () => {
  expect(cn("rounded-control", "rounded-panel")).toBe("rounded-panel");
});

it("lets a caller's class win over a component's", () => {
  expect(cn("bg-action px-6", "bg-danger")).toBe("px-6 bg-danger");
});

it("skips empty and false values", () => {
  expect(cn("flex", false, undefined, null, "", "gap-2")).toBe("flex gap-2");
});
