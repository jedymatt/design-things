import { Link } from "react-router";
import { guidePages } from "../concepts/virtual-pagibig/pages/guidePages.ts";

export function ConceptsIndex() {
  return (
    <main className="wrap py-12 font-sans text-body text-ink">
      <h1 className="text-title">Design things</h1>
      <p className="mt-2">Redesign concepts. Each one is unofficial.</p>
      <section className="mt-8">
        <h2 className="text-heading">Virtual Pag-IBIG</h2>
        <ul className="mt-3 space-y-2">
          {guidePages.map((page) => (
            <li key={page.path}>
              <Link className="underline underline-offset-3" to={page.path}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
