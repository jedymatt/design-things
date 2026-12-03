import { Link } from "react-router";

export function ConceptsIndex() {
  return (
    <main className="wrap py-12 font-sans text-body text-ink">
      <h1 className="text-title">Design things</h1>
      <p className="mt-2">Redesign concepts. Each one is unofficial.</p>
      <ul className="mt-8">
        <li>
          <Link className="underline underline-offset-3" to="/virtual-pagibig/design-system">
            Virtual Pag-IBIG: design system
          </Link>
        </li>
      </ul>
    </main>
  );
}
