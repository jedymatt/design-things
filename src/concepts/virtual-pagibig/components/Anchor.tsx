import type { AnchorHTMLAttributes } from "react";
import { Link as RouterLink } from "react-router";

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Every link's element. A path inside the app (one leading "/") changes page through the
 * router, without a reload; anything else, `//host` included, is a plain link.
 */
export function Anchor({ href, ...anchor }: AnchorProps) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return <RouterLink to={href} {...anchor} />;
  }
  return <a href={href} {...anchor} />;
}
