import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router";
import { cx } from "../lib/cx.ts";
import { demoPage, docsPages } from "./docsPages.ts";

const item = "inline-flex h-12 items-center gap-1 border-b-2 font-medium whitespace-nowrap";
const idle = "border-transparent text-ink-muted hover:text-ink";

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
            <NavLink
              to={page.path}
              className={({ isActive }) => cx(item, isActive ? "border-action text-ink" : idle)}
            >
              {page.label}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to={demoPage.path} target="_blank" className={cx(item, idle)}>
            {demoPage.label}
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
