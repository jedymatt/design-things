import { expect, it } from "vite-plus/test";
import { type ColourToken, colourTokens } from "./tokens.ts";

it("only accepts real token names in contrast checks", () => {
  const misspelt: ColourToken = {
    name: "ink",
    use: "Text",
    // @ts-expect-error "inc" is not a token, so the type check must reject it
    checks: [["inc", "ground"]],
  };
  expect(misspelt.checks).toHaveLength(1);
  expect(colourTokens.length).toBeGreaterThan(0);
});
