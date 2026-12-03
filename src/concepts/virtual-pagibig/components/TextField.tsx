import { type InputHTMLAttributes, useId } from "react";
import { cn } from "../lib/cn.ts";
import { describedBy } from "../lib/field.ts";
import { FieldFrame } from "./FieldFrame.tsx";

type TextFieldProps = {
  label: string;
  hint?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({ label, hint, error, id, className, ...input }: TextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error}>
      <input
        {...input}
        id={fieldId}
        aria-describedby={describedBy(fieldId, hint, error)}
        aria-invalid={error ? true : undefined}
        className={cn(
          "h-12 w-full rounded-control border bg-ground px-4 text-body text-ink placeholder:text-ink-muted",
          error ? "border-danger" : "border-line-strong",
          className,
        )}
      />
    </FieldFrame>
  );
}
