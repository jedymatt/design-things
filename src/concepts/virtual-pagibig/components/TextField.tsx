import { type InputHTMLAttributes, useId } from "react";
import { cx } from "../lib/cx.ts";
import { controlClass, describedBy } from "../lib/field.ts";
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
        className={cx(controlClass, error ? "border-danger" : "border-line-strong", className)}
      />
    </FieldFrame>
  );
}
