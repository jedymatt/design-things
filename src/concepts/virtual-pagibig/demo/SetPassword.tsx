import { CircleCheck, Circle } from "lucide-react";
import { useId, useState } from "react";
import { useNavigate } from "react-router";
import { PasswordField } from "../components/PasswordField.tsx";
import { TextField } from "../components/TextField.tsx";
import { cn } from "../lib/cn.ts";
import { maskEmail, useAccountFlow } from "./accountFlow.ts";
import { DemoForm } from "./DemoForm.tsx";
import { passwordRules } from "./passwordRules.ts";
import { demoPaths } from "./paths.ts";

/**
 * Set your password: the temporary one from the email, then the member's own, with a checklist
 * that ticks as it's typed. The email is locked when it came from Reset, otherwise editable.
 * The logged-in area isn't in the demo, so the submit ends at the not-in-demo page.
 */
export function SetPassword() {
  const { email } = useAccountFlow();
  const known = email !== null && maskEmail(email) !== null;
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const rulesId = useId();

  return (
    <div className="mx-auto max-w-[26rem]">
      <h1 className="text-center text-title">Set your password</h1>
      <p className="mt-2 text-center text-ink-muted">
        Use the temporary password from your email, then choose your own. You'll use it every time
        you log in.
      </p>
      <DemoForm
        submitLabel="Set password and log in"
        notice="line"
        onDemoSubmit={() => void navigate(demoPaths.notInDemo)}
      >
        <TextField
          label="Email address"
          type="email"
          inputMode="email"
          autoCapitalize="off"
          spellCheck={false}
          autoComplete="off"
          defaultValue={email ?? ""}
          readOnly={known}
          className={cn(known && "bg-surface text-ink-muted")}
        />
        <PasswordField label="Temporary password" hint="From the email we sent you" />
        <div>
          <PasswordField
            label="New password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-describedby={rulesId}
          />
          <ul id={rulesId} className="mt-3 space-y-1.5 text-label font-normal">
            {passwordRules.map((rule) => {
              const met = rule.met(password);
              const Icon = met ? CircleCheck : Circle;
              return (
                <li key={rule.id} className={cn("flex gap-2", met ? "text-ink" : "text-ink-muted")}>
                  <Icon
                    aria-hidden
                    strokeWidth={2}
                    className={cn("mt-0.5 size-4 shrink-0", met && "text-success")}
                  />
                  <span>
                    {rule.label}
                    {met && <span className="sr-only">, done</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </DemoForm>
    </div>
  );
}
