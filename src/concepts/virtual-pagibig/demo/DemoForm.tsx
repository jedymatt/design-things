import { Form } from "@base-ui/react/form";
import { type ReactNode, useState } from "react";
import { Button } from "../components/Button.tsx";
import { Notice } from "../components/Notice.tsx";

type DemoFormProps = { submitLabel: string; children: ReactNode };

/**
 * A form that looks real and sends nothing. It says so before anything is typed, and again
 * after a submit (by button or Enter) in a status region that screen readers announce.
 */
export function DemoForm({ submitLabel, children }: DemoFormProps) {
  const [sent, setSent] = useState(false);

  return (
    <div className="mt-6 space-y-6">
      <Notice tone="warning" title="Demo only">
        Use made-up details. Nothing you type here is sent anywhere.
      </Notice>
      <Form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        {children}
        <Button type="submit" fullWidth>
          {submitLabel}
        </Button>
      </Form>
      <div role="status">{sent && <Notice tone="info">Demo only: nothing was sent.</Notice>}</div>
    </div>
  );
}
