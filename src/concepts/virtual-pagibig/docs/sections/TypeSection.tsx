import { type ReactNode, useEffect, useRef, useState } from "react";

const SAMPLE = "Pay, apply and check your records";

type SpecimenProps = { name: string; use: string; children: ReactNode };

/** Shows the size, line height and weight its sample actually renders at this width. */
function Specimen({ name, use, children }: SpecimenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState("");

  useEffect(() => {
    const measure = () => {
      const sample = ref.current?.firstElementChild;
      if (!sample) return;
      const s = getComputedStyle(sample);
      setMetrics(`${parseFloat(s.fontSize)}/${parseFloat(s.lineHeight)} · ${s.fontWeight}`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <li className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
      <div className="text-label font-normal text-ink-muted">
        <code className="font-semibold text-ink">{name}</code>
        <div className="tabular-nums">{metrics}</div>
        <div>{use}</div>
      </div>
      <div ref={ref} className="min-w-0 break-words">
        {children}
      </div>
    </li>
  );
}

export function TypeSection() {
  return (
    <section aria-labelledby="scale" className="mt-12">
      <h2 id="scale" className="text-heading">
        Scale
      </h2>
      <p className="mt-2 max-w-[65ch] text-ink-muted">
        Five sizes. Title and heading grow from 1024px wide; the numbers show what this screen
        renders.
      </p>
      <ul className="mt-6 border-t border-line">
        <Specimen name="title" use="One per page (h1)">
          <p className="text-title">{SAMPLE}</p>
        </Specimen>
        <Specimen name="heading" use="Sections (h2)">
          <p className="text-heading">{SAMPLE}</p>
        </Specimen>
        <Specimen name="subhead" use="Groups and card titles (h3)">
          <p className="text-subhead">{SAMPLE}</p>
        </Specimen>
        <Specimen name="body" use="All reading text, inputs, buttons">
          <p className="text-body">{SAMPLE}</p>
        </Specimen>
        <Specimen name="label" use="Field labels, hints, meta">
          <p className="text-label">{SAMPLE}</p>
        </Specimen>
      </ul>
    </section>
  );
}
