import { useEffect, useRef, useState } from "react";
import { Link } from "../components/Link.tsx";
import { Notice } from "../components/Notice.tsx";
import { PasswordField } from "../components/PasswordField.tsx";
import { TextField } from "../components/TextField.tsx";
import { DemoForm } from "./DemoForm.tsx";
import { demoPaths } from "./paths.ts";

/**
 * Log in, centred in the auth layout. The demo checks no passwords, so every Log in shows the
 * wrong-password message: it is the state members most need designed, and it says plainly
 * that nothing was checked or sent.
 */
export function LogIn() {
  const [password, setPassword] = useState("");
  const [tries, setTries] = useState(0);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tries > 0) alertRef.current?.focus();
  }, [tries]);

  return (
    <div className="mx-auto max-w-[26rem]">
      <h1 className="text-center text-title">Log in</h1>
      <p className="mt-2 text-center text-ink-muted">See your savings, loans and contributions.</p>
      <DemoForm
        submitLabel="Log in"
        notice="line"
        onDemoSubmit={() => {
          setPassword("");
          setTries((n) => n + 1);
        }}
      >
        {tries > 0 && (
          <Notice
            ref={alertRef}
            tone="danger"
            role="alert"
            tabIndex={-1}
            title="That email and password don't match."
          >
            <p>
              After a few more wrong tries, your account locks for a while.{" "}
              <Link href={demoPaths.resetPassword}>Reset your password</Link>
            </p>
            <p className="mt-2 text-label font-normal text-ink-muted">
              Demo only: the demo doesn't check passwords, and nothing was sent.
            </p>
          </Notice>
        )}
        <TextField
          label="Email address"
          type="email"
          inputMode="email"
          autoCapitalize="off"
          spellCheck={false}
          autoComplete="off"
        />
        <PasswordField
          label="Password"
          labelAction={<Link href={demoPaths.resetPassword}>Forgot password?</Link>}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={
            tries > 0
              ? "Check your password and try again. Passwords are case-sensitive."
              : undefined
          }
        />
      </DemoForm>
      <p className="mt-6 text-label font-normal text-ink-muted">
        Trouble logging in? <Link href={demoPaths.troubleLoggingIn}>Get help</Link>
      </p>
      <p className="mt-6 border-t border-line pt-6 text-center">
        No account yet? <Link href={demoPaths.createAccount}>Create account</Link>
      </p>
    </div>
  );
}
