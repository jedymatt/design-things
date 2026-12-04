import { Field } from "@base-ui/react/field";
import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

type FieldFrameProps = {
  label: string;
  /** A link beside the label, outside it, such as "Forgot password?". */
  labelAction?: ReactNode;
  hint?: string;
  error?: string;
  children: ReactNode;
};

/**
 * Base UI's Field around one control: visible label above, hint and error under it.
 * Field ties the label to the control and lists the hint, then the error, in its
 * aria-describedby, and marks it invalid while there is an error. Without an `error`, the
 * browser's own check still speaks: a made-up "juan" in an email field says what's wrong
 * instead of only turning red.
 */
export function FieldFrame({ label, labelAction, hint, error, children }: FieldFrameProps) {
  return (
    <Field.Root invalid={Boolean(error)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <Field.Label className="block text-label">{label}</Field.Label>
        {labelAction && <span className="text-label">{labelAction}</span>}
      </div>
      <div className="mt-2">{children}</div>
      {hint && (
        <Field.Description className="mt-2 text-label font-normal break-words text-ink-muted">
          {hint}
        </Field.Description>
      )}
      {error ? (
        <ErrorLine match>{error}</ErrorLine>
      ) : (
        <ErrorLine>
          <Field.Validity>{(field) => field.error || "Check this entry."}</Field.Validity>
        </ErrorLine>
      )}
    </Field.Root>
  );
}

/** The error under a control: shown while the field is invalid, or always with `match`. */
function ErrorLine({ match, children }: { match?: boolean; children: ReactNode }) {
  return (
    <Field.Error
      match={match}
      className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-label break-words text-danger"
    >
      <CircleAlert aria-hidden className="mt-0.5 size-4" strokeWidth={2} />
      <span>{children}</span>
    </Field.Error>
  );
}
