import { useEffect, useRef, useState } from "react";
import { contrastRatio } from "../../lib/contrast.ts";
import { colourTokens } from "../../tokens.ts";

const HEX = /^#[0-9a-f]{6}$/i;

/** Reads each token's value from the concept root, so theme.css stays the only source. */
function useTokenValues(): [React.RefObject<HTMLElement | null>, Record<string, string>] {
  const ref = useRef<HTMLElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const root = ref.current?.closest(".vp") ?? document.documentElement;
    const style = getComputedStyle(root);
    setValues(
      Object.fromEntries(
        colourTokens.map((t) => [t.name, style.getPropertyValue(`--${t.name}`).trim()]),
      ),
    );
  }, []);

  return [ref, values];
}

function ratio(values: Record<string, string>, fg: string, bg: string): string {
  const a = values[fg];
  const b = values[bg];
  if (!a || !b || !HEX.test(a) || !HEX.test(b)) return "–";
  return `${contrastRatio(a, b).toFixed(1)}:1`;
}

export function ColourSection() {
  const [ref, values] = useTokenValues();

  return (
    <section ref={ref} aria-labelledby="colour" className="mt-16">
      <h2 id="colour" className="text-heading">
        Colour
      </h2>
      <p className="mt-2 max-w-[65ch] text-ink-muted">
        The page stays mostly neutral. Navy is the only accent. Status colours appear only in
        notices and field errors. The logo’s yellow and red are not tokens.
      </p>
      <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
        {colourTokens.map((token) => (
          <li key={token.name} className="rounded-panel border border-line p-4">
            <div
              className="h-16 rounded-control border border-line"
              style={{ background: `var(--${token.name})` }}
            />
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <code className="font-semibold">{token.name}</code>
              <span className="text-label font-normal text-ink-muted tabular-nums uppercase">
                {values[token.name] || "–"}
              </span>
            </div>
            <p className="mt-1 text-label font-normal">{token.use}</p>
            {token.checks.length > 0 && (
              <ul className="mt-3 space-y-1 text-label font-normal text-ink-muted">
                {token.checks.map(([fg, bg]) => (
                  <li key={`${fg}-${bg}`} className="flex justify-between gap-2">
                    <span>
                      {fg} on {bg}
                    </span>
                    <span className="text-ink tabular-nums">{ratio(values, fg, bg)}</span>
                  </li>
                ))}
              </ul>
            )}
            {token.note && (
              <p className="mt-2 text-label font-normal text-ink-muted">{token.note}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
