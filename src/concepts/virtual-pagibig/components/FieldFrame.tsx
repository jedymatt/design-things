import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

type FieldFrameProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/** The ids a control's aria-describedby lists: hint first, then error. */
export function describedBy(id: string, hint?: string, error?: string): string | undefined {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export const controlClass =
  "h-12 w-full rounded-control border bg-ground px-4 text-body text-ink placeholder:text-ink-muted";

/** Visible label above the control; hint and error under it. */
export function FieldFrame({ id, label, hint, error, children }: FieldFrameProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-label">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-label font-normal text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p className="mt-2 flex items-start gap-2 text-label text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          <span id={`${id}-error`}>{error}</span>
        </p>
      )}
    </div>
  );
}
