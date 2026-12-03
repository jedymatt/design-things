import { Field } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import { ChevronDown } from "lucide-react";
import type { ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "../lib/cn.ts";
import { FieldFrame } from "./FieldFrame.tsx";

type SelectProps = {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
} & SelectHTMLAttributes<HTMLSelectElement>;

/** A native <select> (its picker is best on phones), wired into Base UI's Field. */
export function Select({
  label,
  hint,
  error,
  className,
  children,
  "aria-describedby": describedBy,
  ...select
}: SelectProps) {
  return (
    <FieldFrame label={label} hint={hint} error={error}>
      <div className="relative">
        {/* Field.Control merges a caller's aria-describedby with the hint and error ids. */}
        <Field.Control
          aria-describedby={describedBy}
          render={(props) => (
            <select
              {...mergeProps<"select">(props, select)}
              className={cn(
                "h-12 w-full appearance-none rounded-control border border-line-strong bg-ground pr-12 pl-4 text-body text-ink data-invalid:border-danger",
                className,
              )}
            >
              {children}
            </select>
          )}
        />
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink-muted"
          strokeWidth={1.75}
        />
      </div>
    </FieldFrame>
  );
}
