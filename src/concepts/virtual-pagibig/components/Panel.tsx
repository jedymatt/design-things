import type { HTMLAttributes } from "react";
import { cx } from "../lib/cx.ts";

/** A surface block for grouping: a balance, a how-to. */
export function Panel({ className, ...div }: HTMLAttributes<HTMLDivElement>) {
  return <div {...div} className={cx("rounded-panel bg-surface p-4 sm:p-6", className)} />;
}
