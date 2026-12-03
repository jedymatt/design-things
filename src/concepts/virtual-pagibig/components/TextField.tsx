import { Field } from "@base-ui/react/field";
import type { InputHTMLAttributes } from "react";
import { cn } from "../lib/cn.ts";
import { FieldFrame } from "./FieldFrame.tsx";

type TextFieldProps = {
  label: string;
  hint?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({ label, hint, error, className, ...input }: TextFieldProps) {
  return (
    <FieldFrame label={label} hint={hint} error={error}>
      <Field.Control
        {...input}
        className={cn(
          "h-12 w-full rounded-control border border-line-strong bg-ground px-4 text-body text-ink placeholder:text-ink-muted data-invalid:border-danger",
          className,
        )}
      />
    </FieldFrame>
  );
}
