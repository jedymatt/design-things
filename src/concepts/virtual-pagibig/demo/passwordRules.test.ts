import { expect, it } from "vite-plus/test";
import { passwordRules } from "./passwordRules.ts";

const metBy = (value: string) => passwordRules.filter((rule) => rule.met(value)).map((r) => r.id);

it("lists the rules in order", () => {
  expect(passwordRules.map((rule) => rule.label)).toEqual([
    "8 or more characters",
    "A capital letter",
    "A small letter",
    "A number",
  ]);
});

it("checks each rule on its own", () => {
  expect(metBy("Abcdefg1")).toEqual(["length", "upper", "lower", "number"]);
  expect(metBy("abc")).toEqual(["lower"]);
  expect(metBy("ABCDEFGH")).toEqual(["length", "upper"]);
  expect(metBy("12345678")).toEqual(["length", "number"]);
});
