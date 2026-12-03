import { NavLink } from "react-router";
import { cx } from "../lib/cx.ts";
import { guidePages } from "./guidePages.ts";

/** Moves between the concept's pages. The current one gets a 2px navy bar. */
export function PageNav() {
  return (
    <nav aria-label="Concept pages" className="border-b border-line">
      <ul className="wrap flex gap-6 overflow-x-auto">
        {guidePages.map((page) => (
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
