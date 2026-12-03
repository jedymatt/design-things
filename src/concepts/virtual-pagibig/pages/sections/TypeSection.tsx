import { useEffect, useRef, useState } from "react";
import { cx } from "../../lib/cx.ts";

const sizes = [
  { name: "title", className: "text-title", use: "One per page (h1)" },
  { name: "heading", className: "text-heading", use: "Sections (h2)" },
  { name: "subhead", className: "text-subhead", use: "Groups and card titles (h3)" },
  { name: "body", className: "text-body", use: "All reading text, inputs, buttons" },
  { name: "label", className: "text-label", use: "Field labels, hints, meta" },
];

/** Shows the size, line height and weight the specimen actually renders at this width. */
function Specimen({ name, className, use }: (typeof sizes)[number]) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [metrics, setMetrics] = useState("");

  useEffect(() => {
    const measure = () => {
      if (!ref.current) return;
      const s = getComputedStyle(ref.current);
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
      <p ref={ref} className={cx(className, "min-w-0 break-words")}>
        Pay, apply and check your records
      </p>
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
        {sizes.map((size) => (
          <Specimen key={size.name} {...size} />
        ))}
      </ul>
    </section>
  );
}
