import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { cn } from "../lib/cn.ts";
import { demoPage, docsPages } from "./docsPages.ts";

/**
 * Moves between the docs pages. The current page gets a 2px navy bar.
 * The demo opens in a new tab, so the docs stay open beside it.
 */
export function DocsNav() {
  return (
    <nav aria-label="Concept pages">
      <ul className="flex gap-6 overflow-x-auto">
        {docsPages.map((page) => (
          <li key={page.path}>
            <DocsNavLink to={page.path}>{page.label}</DocsNavLink>
          </li>
        ))}
        <li>
          <DocsNavLink to={demoPage.path} newTab>
            {demoPage.label}
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </DocsNavLink>
        </li>
      </ul>
    </nav>
  );
}

function DocsNavLink({
  to,
  newTab,
  children,
}: {
  to: string;
  newTab?: boolean;
  children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      target={newTab ? "_blank" : undefined}
      className={({ isActive }) =>
        cn(
          "inline-flex h-12 items-center gap-1 border-b-2 font-medium whitespace-nowrap",
          isActive ? "border-action text-ink" : "border-transparent text-ink-muted hover:text-ink",
        )
      }
    >
      {children}
    </NavLink>
  );
}
