/**
 * The colour tokens the style guide documents. Values live only in theme.css;
 * the page reads them from CSS, so this list holds names, uses and what to check.
 */
export type TokenName =
  | "ink"
  | "ink-muted"
  | "action"
  | "action-hover"
  | "on-action"
  | "tint"
  | "surface"
  | "ground"
  | "line"
  | "line-strong"
  | "danger"
  | "danger-tint"
  | "success"
  | "success-tint"
  | "warning"
  | "warning-tint";

export type ColourToken = {
  name: TokenName;
  use: string;
  /** Contrast pairs to report, as [foreground, background] token names. */
  checks: [TokenName, TokenName][];
  note?: string;
};

const onLightGrounds = (name: TokenName): [TokenName, TokenName][] => [
  [name, "ground"],
  [name, "surface"],
  [name, "tint"],
];

export const colourTokens: ColourToken[] = [
  { name: "ink", use: "Text and headings", checks: onLightGrounds("ink") },
  {
    name: "ink-muted",
    use: "Hints, meta, secondary lines",
    checks: onLightGrounds("ink-muted"),
  },
  {
    name: "action",
    use: "Main button, links, focus ring, icons in tiles",
    checks: [...onLightGrounds("action"), ["on-action", "action"]],
  },
  {
    name: "action-hover",
    use: "Hover and pressed state of action",
    checks: [["on-action", "action-hover"]],
  },
  { name: "on-action", use: "Text and icons on navy", checks: [["on-action", "action"]] },
  { name: "tint", use: "Selected rows, icon tiles, info notices", checks: [["ink", "tint"]] },
  { name: "surface", use: "Panels and alternate sections", checks: [["ink", "surface"]] },
  { name: "ground", use: "The page", checks: [["ink", "ground"]] },
  {
    name: "line",
    use: "Dividers and hairlines",
    checks: [],
    note: "Decorative: needs no contrast",
  },
  {
    name: "line-strong",
    use: "Input and checkbox borders",
    checks: [["line-strong", "ground"]],
    note: "3:1 needed for borders",
  },
  {
    name: "danger",
    use: "Error text and borders",
    checks: [
      ["danger", "ground"],
      ["danger", "danger-tint"],
    ],
  },
  { name: "danger-tint", use: "Error notice ground", checks: [["ink", "danger-tint"]] },
  {
    name: "success",
    use: "Confirmation icons and text",
    checks: [
      ["success", "ground"],
      ["success", "success-tint"],
    ],
  },
  { name: "success-tint", use: "Success notice ground", checks: [["ink", "success-tint"]] },
  {
    name: "warning",
    use: "Warning icons and text",
    checks: [
      ["warning", "ground"],
      ["warning", "warning-tint"],
    ],
  },
  { name: "warning-tint", use: "Warning notice ground", checks: [["ink", "warning-tint"]] },
];
