const steps = [4, 8, 12, 16, 24, 32, 48, 64];

const radii = [
  { name: "control", className: "rounded-control", px: 8, use: "Buttons, inputs, icon tiles" },
  { name: "panel", className: "rounded-panel", px: 12, use: "Panels, notices, dialogs" },
];

export function SpacingSection() {
  return (
    <section aria-labelledby="spacing" className="mt-16">
      <h2 id="spacing" className="text-heading">
        Spacing and radius
      </h2>
      <p className="mt-2 max-w-[65ch] text-ink-muted">
        Eight spacing steps and two radii. No shadows: space, lines and surfaces do the separating.
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <ul className="space-y-2">
          {steps.map((px) => (
            <li key={px} className="flex items-center gap-4">
              <span className="w-12 text-label font-normal text-ink-muted tabular-nums">
                {px}px
              </span>
              <span className="h-4 bg-action" style={{ width: px }} />
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-6">
          {radii.map((r) => (
            <li key={r.name} className="w-40">
              <div className={`size-24 border-2 border-action bg-tint ${r.className}`} />
              <div className="mt-2 text-label font-normal">
                <code className="font-semibold">{r.name}</code> · {r.px}px
              </div>
              <div className="text-label font-normal text-ink-muted">{r.use}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
