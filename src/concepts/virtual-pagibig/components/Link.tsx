import type { AnchorHTMLAttributes } from "react";
import { cn } from "../lib/cn.ts";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: "default" | "inverse" };

/** Always underlined; `inverse` is for navy grounds. Visited links keep their colour. */
export function Link({ tone = "default", className, ...anchor }: LinkProps) {
  return (
    <a
      {...anchor}
      className={cn(
        "font-medium underline underline-offset-3",
        tone === "inverse" ? "text-on-action" : "text-action",
        className,
      )}
    />
  );
}
