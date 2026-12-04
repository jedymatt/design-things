import { useNavigate } from "react-router";
import { Link } from "../components/Link.tsx";
import { TextField } from "../components/TextField.tsx";
import { useAccountFlow } from "./accountFlow.ts";
import { DemoForm } from "./DemoForm.tsx";
import { demoPaths } from "./paths.ts";

const copy = {
  reset: {
    title: "Reset your password",
    intro: "Enter the email you use to log in. We'll send a temporary password to it.",
    submit: "Email me a temporary password",
    sent: "temporary-password",
  },
  unlock: {
    title: "Unlock your account",
    intro: "Enter the email you use to log in. We'll email you a link to unlock it.",
    submit: "Email me an unlock link",
    sent: "unlock-link",
  },
} as const;

/** Reset your password and Unlock your account: one email field, then Check your email. */
export function EmailRecovery({ kind }: { kind: "reset" | "unlock" }) {
  const { remember } = useAccountFlow();
  const navigate = useNavigate();
  const page = copy[kind];

  return (
    <div className="mx-auto max-w-[26rem]">
      <Link href={demoPaths.troubleLoggingIn}>← Trouble logging in</Link>
      <h1 className="mt-6 text-center text-title">{page.title}</h1>
      <p className="mt-2 text-center text-ink-muted">{page.intro}</p>
      <DemoForm
        submitLabel={page.submit}
        notice="line"
        onDemoSubmit={(data) => {
          const email = data.get("email");
          remember(typeof email === "string" ? email.trim() : "", page.sent);
          void navigate(demoPaths.checkEmail);
        }}
      >
        <TextField
          label="Email address"
          name="email"
          type="email"
          inputMode="email"
          autoCapitalize="off"
          spellCheck={false}
          autoComplete="off"
        />
      </DemoForm>
      <p className="mt-6 text-center">
        Remembered it? <Link href={demoPaths.logIn}>Back to log in</Link>
      </p>
    </div>
  );
}
