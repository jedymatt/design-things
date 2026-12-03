import { NavLink } from "react-router";
import { cx } from "../lib/cx.ts";
import { demoPage, docsPages } from "./docsPages.ts";

/** Moves between the docs pages, and out to the demo. The current page gets a 2px navy bar. */
export function DocsNav() {
  return (
    <nav aria-label="Concept pages">
      <ul className="flex gap-6 overflow-x-auto">
        {[...docsPages, demoPage].map((page) => (
          <li key={page.path}>
            <NavLink
              to={page.path}
              className={({ isActive }) =>
                cx(
                  "inline-flex h-12 items-center border-b-2 font-medium whitespace-nowrap",
                  isActive
                    ? "border-action text-ink"
                    : "border-transparent text-ink-muted hover:text-ink",
                )
              }
            >
              {page.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
