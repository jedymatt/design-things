import type { AnchorHTMLAttributes } from "react";
import { cn } from "../lib/cn.ts";
import { Anchor } from "./Anchor.tsx";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: "default" | "inverse";
};

/** Always underlined; `inverse` is for navy grounds. Visited links keep their colour. */
export function Link({ tone = "default", className, ...anchor }: LinkProps) {
  return (
    <Anchor
      {...anchor}
      className={cn(
        "font-medium underline underline-offset-3",
        tone === "inverse" ? "text-on-action" : "text-action",
        className,
      )}
    />
  );
}
