import { demoPaths } from "../demo/paths.ts";

/** The concept's documentation pages, in nav order. */
export const docsPages = [
  { label: "Design system", path: "/virtual-pagibig/design-system" },
  { label: "Typography", path: "/virtual-pagibig/typography" },
  { label: "Components", path: "/virtual-pagibig/components" },
];

/** The demo: the Virtual Pag-IBIG app itself, in its own chrome. */
export const demoPage = { label: "Demo", path: demoPaths.home };
