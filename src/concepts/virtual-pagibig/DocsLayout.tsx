import "@fontsource-variable/hanken-grotesk";
import { Link, Outlet } from "react-router";
import { DocsNav } from "./docs/DocsNav.tsx";
import "./theme.css";

/** Plain documentation chrome: no Pag-IBIG header or footer, nothing that looks like the app. */
export function DocsLayout() {
  return (
    <div className="vp isolate flex min-h-dvh flex-col bg-ground font-sans text-body text-ink">
      <header className="border-b border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 pt-3 lg:pt-0">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link to="/" className="text-ink-muted hover:text-ink">
                  Design Things
                </Link>
              </li>
              <li aria-hidden="true" className="text-line-strong">
                //
              </li>
              <li>
                <Link to="/virtual-pagibig/design-system" className="font-semibold">
                  Virtual Pag-IBIG Redesign
                </Link>
              </li>
            </ol>
          </nav>
          <DocsNav />
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <p className="wrap py-6 text-label font-normal text-ink-muted">
          Unofficial hobby concept. Not connected to Pag-IBIG Fund.
        </p>
      </footer>
    </div>
  );
}
