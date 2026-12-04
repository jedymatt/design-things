import { Field } from "@base-ui/react/field";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { FieldFrame } from "./FieldFrame.tsx";

export type TextFieldProps = {
  label: string;
  labelAction?: ReactNode;
  hint?: string;
  error?: string;
  /** A control inside the field's right edge, such as Show / Hide. The input makes room for it. */
  trailing?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({
  label,
  labelAction,
  hint,
  error,
  trailing,
  className,
  ...input
}: TextFieldProps) {
  const control = (
    <Field.Control
      {...input}
      className={cn(
        "h-12 w-full rounded-control border border-line-strong bg-ground px-4 text-body text-ink placeholder:text-ink-muted data-invalid:border-danger",
        trailing && "pr-20",
        className,
      )}
    />
  );
  return (
    <FieldFrame label={label} labelAction={labelAction} hint={hint} error={error}>
      {trailing ? (
        <div className="relative">
          {control}
          <div className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</div>
        </div>
      ) : (
        control
      )}
    </FieldFrame>
  );
}
