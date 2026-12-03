import { PageNav } from "./PageNav.tsx";
import { TypeSection } from "./sections/TypeSection.tsx";

const rules = [
  "One family: Hanken Grotesk, weights 400, 500 and 600 only.",
  "Sentence case everywhere, headings and buttons included. No all-caps.",
  "Nothing under 14px. Reading text is 16px with a 24px line.",
  "Lines stop at about 65 characters.",
  "Amounts, MID numbers and dates use tabular figures, so digits line up.",
];

export function Typography() {
  return (
    <>
      <PageNav />
      <div className="wrap py-12">
        <h1 className="text-title">Typography</h1>
        <p className="mt-3 max-w-[65ch] text-ink-muted">
          One typeface, five sizes. Today’s site mixes a generic sans, changing letter spacing and a
          Times fallback; this replaces all of it.
        </p>
        <TypeSection />
        <section aria-labelledby="rules" className="mt-12">
          <h2 id="rules" className="text-heading">
            Rules
          </h2>
          <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-4">
            <div className="rounded-panel bg-surface p-4">
              <p className="text-label text-ink-muted">Proportional</p>
              <p className="mt-1 text-subhead">
                ₱ 11,111.10
                <br />₱ 48,250.00
              </p>
            </div>
            <div className="rounded-panel bg-surface p-4">
              <p className="text-label text-ink-muted">Tabular</p>
              <p className="mt-1 text-subhead tabular-nums">
                ₱ 11,111.10
                <br />₱ 48,250.00
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
