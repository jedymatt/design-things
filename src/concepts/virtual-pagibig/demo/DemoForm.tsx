import { type ReactNode, useState } from "react";
import { Button } from "../components/Button.tsx";
import { Notice } from "../components/Notice.tsx";
import { cn } from "../lib/cn.ts";

type DemoFormProps = {
  submitLabel: string;
  /** How it says so up front: a warning panel, or a quiet centred line under the title. */
  notice?: "panel" | "line";
  children: ReactNode;
  /**
   * Takes over the submit: called with the form's data instead of showing the "nothing was
   * sent" notice, for pages that answer a submit themselves (Log in's wrong-password message).
   */
  onDemoSubmit?: (data: FormData) => void;
};

/**
 * A form that looks real and sends nothing. It says so before anything is typed, and again
 * after a submit (by button or Enter) in a status region that screen readers announce.
 * A plain form with noValidate: made-up details like "juan" for an email still submit.
 */
export function DemoForm({ submitLabel, notice = "panel", children, onDemoSubmit }: DemoFormProps) {
  const [sent, setSent] = useState(false);

  return (
    <>
      {notice === "line" && (
        <p className="mt-2 text-center text-label font-normal text-ink-muted">
          Demo only: use made-up details. Nothing you type here is sent anywhere.
        </p>
      )}
      <div className={cn("space-y-6", notice === "line" ? "mt-8" : "mt-6")}>
        {notice === "panel" && (
          <Notice tone="warning" title="Demo only">
            Use made-up details. Nothing you type here is sent anywhere.
          </Notice>
        )}
        <form
          noValidate
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (onDemoSubmit) onDemoSubmit(new FormData(event.currentTarget));
            else setSent(true);
          }}
        >
          {children}
          <Button type="submit" fullWidth>
            {submitLabel}
          </Button>
        </form>
        <div role="status">{sent && <Notice tone="info">Demo only: nothing was sent.</Notice>}</div>
      </div>
    </>
  );
}
