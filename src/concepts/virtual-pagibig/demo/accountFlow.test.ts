import { expect, it } from "vite-plus/test";
import { maskEmail } from "./accountFlow.ts";

it("masks an email to its first letter and domain", () => {
  expect(maskEmail("juan.delacruz@gmail.com")).toBe("j•••••@gmail.com");
});

it("gives up on an email it can't mask", () => {
  for (const email of ["juan", "@gmail.com", "juan@", ""]) {
    expect(maskEmail(email)).toBeNull();
  }
});
