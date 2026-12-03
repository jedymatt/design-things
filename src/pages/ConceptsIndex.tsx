import "@fontsource-variable/hanken-grotesk";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import "../concepts/virtual-pagibig/theme.css";

/** The site's front page: one entry per concept, each linking to that concept's home. */
export function ConceptsIndex() {
  return (
    <div className="flex min-h-dvh flex-col bg-ground font-sans text-body text-ink">
      <main className="wrap w-full flex-1 py-16 lg:py-24">
        <header className="max-w-[40rem]">
          <p className="text-label text-ink-muted">Design Things</p>
          <h1 className="mt-3 text-title">Redesigns of sites people actually have to use.</h1>
          <p className="mt-4 text-ink-muted">
            Each concept starts from screenshots of the real thing and asks what it would look like
            smaller, calmer and easier on a phone. Hobby work, all unofficial.
          </p>
        </header>

        <section aria-labelledby="concepts-heading" className="mt-14 lg:mt-20">
          <h2 id="concepts-heading" className="text-label text-ink-muted">
            Concepts
          </h2>
          <ul className="mt-4 border-t border-line">
            <li className="border-b border-line">
              <article className="group relative grid gap-6 rounded-panel py-8 outline-offset-4 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-action sm:grid-cols-[14rem_1fr_auto] sm:items-center sm:gap-8">
                <VirtualPagibigPreview />
                <div>
                  <h3 className="text-heading">
                    <Link
                      to="/virtual-pagibig/design-system"
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      Virtual Pag-IBIG
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-ink-muted">
                    The Pag-IBIG Fund member portal’s public pages: one typeface, one accent colour
                    and a shorter path to each task.
                  </p>
                  <p className="mt-3 text-label font-normal text-ink-muted">
                    Design system, typography, components and a clickable demo
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="hidden size-6 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink sm:block"
                />
              </article>
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-line">
        <p className="wrap py-6 text-label font-normal text-ink-muted">
          Not affiliated with any organisation shown here.
        </p>
      </footer>
    </div>
  );
}

/** A thumbnail in the concept's own colours and typeface. Decorative. */
function VirtualPagibigPreview() {
  return (
    <div
      aria-hidden="true"
      className="vp flex aspect-[5/2] sm:aspect-[7/4] flex-col justify-between rounded-panel bg-action p-5 text-on-action ring-2 ring-transparent transition-shadow group-hover:ring-line-strong"
    >
      <span className="text-[2.5rem] leading-none font-semibold tracking-[-0.03em]">Aa</span>
      <span className="flex gap-1.5">
        <span className="size-5 rounded-full bg-ink ring-1 ring-on-action/40" />
        <span className="size-5 rounded-full bg-tint" />
        <span className="size-5 rounded-full bg-surface" />
        <span className="size-5 rounded-full bg-success" />
      </span>
    </div>
  );
}
