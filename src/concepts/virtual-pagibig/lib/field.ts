/** The ids a control's aria-describedby lists: hint first, then error. */
export function describedBy(id: string, hint?: string, error?: string): string | undefined {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export const controlClass =
  "h-12 w-full rounded-control border bg-ground px-4 text-body text-ink placeholder:text-ink-muted";
