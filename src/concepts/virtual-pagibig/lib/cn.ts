import { createCn } from "cn/config";

/**
 * Joins classes and resolves Tailwind conflicts, so a caller's class wins over a component's.
 * Knows the theme's own type sizes and radii: without them `cn` reads `text-title` as a colour
 * and drops it next to `text-ink`.
 */
export const cn = createCn({
  extend: {
    theme: { radius: ["control", "panel"] },
    classGroups: {
      "font-size": [{ text: ["title", "heading", "subhead", "body", "label"] }],
    },
  },
});
