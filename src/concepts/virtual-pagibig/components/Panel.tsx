import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn.ts";

/** A surface block for grouping: a balance, a how-to. */
export function Panel({ className, ...div }: HTMLAttributes<HTMLDivElement>) {
  return <div {...div} className={cn("rounded-panel bg-surface p-4 sm:p-6", className)} />;
}
