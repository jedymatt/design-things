import type { ReactNode } from "react";

// The real Pag-IBIG logo is the agency's asset and stays out of git. Drop it in
// src/concepts/virtual-pagibig/assets/ as logo.svg, logo.png or logo.webp to use it.
const realLogo = Object.values(
  import.meta.glob<string>("../assets/logo.{svg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];

/** The logo slot. Without the real file: a plain square and the name, never a look-alike. */
export function Logo({ caption }: { caption?: ReactNode }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      {realLogo ? (
        <img src={realLogo} alt="Virtual Pag-IBIG" className="h-8 w-auto shrink-0" />
      ) : (
        <span aria-hidden className="size-7 shrink-0 rounded-control bg-action" />
      )}
      <span className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:gap-3">
        {!realLogo && <span className="font-semibold whitespace-nowrap">Virtual Pag-IBIG</span>}
        {caption}
      </span>
    </span>
  );
}
