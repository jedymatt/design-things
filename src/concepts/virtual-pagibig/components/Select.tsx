import { ChevronDown } from "lucide-react";
import { type ReactNode, type SelectHTMLAttributes, useId } from "react";
import { cn } from "../lib/cn.ts";
import { describedBy } from "../lib/field.ts";
import { FieldFrame } from "./FieldFrame.tsx";

type SelectProps = {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
} & SelectHTMLAttributes<HTMLSelectElement>;

/** A native <select> (best on phones) in the same frame as TextField. */
export function Select({ label, hint, error, id, className, children, ...select }: SelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error}>
      <div className="relative">
        <select
          {...select}
          id={fieldId}
          aria-describedby={describedBy(fieldId, hint, error)}
          aria-invalid={error ? true : undefined}
          className={cn(
            "h-12 w-full appearance-none rounded-control border bg-ground pr-12 pl-4 text-body text-ink",
            error ? "border-danger" : "border-line-strong",
            className,
          )}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink-muted"
          strokeWidth={1.75}
        />
      </div>
    </FieldFrame>
  );
}
