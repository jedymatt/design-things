import { Mail } from "lucide-react";
import { Button } from "../components/Button.tsx";
import { Link } from "../components/Link.tsx";
import { maskEmail, useAccountFlow } from "./accountFlow.ts";
import { demoPaths } from "./paths.ts";
import { ResendCountdown } from "./ResendCountdown.tsx";

/**
 * After Reset or Unlock: where it went, what to expect, and the next step. A direct visit, or
 * an email that can't be masked, says "your email" instead.
 */
export function CheckEmail() {
  const { email, sent } = useAccountFlow();
  const to = (email ? maskEmail(email) : null) ?? "your email";
  const unlock = sent === "unlock-link";

  return (
    <div className="mx-auto max-w-[26rem]">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-tint text-action">
        <Mail aria-hidden className="size-7" strokeWidth={1.75} />
      </span>
      <h1 className="mt-6 text-center text-title">Check your email</h1>
      <p className="mt-3 text-center">
        We sent {unlock ? "an unlock link" : "a temporary password"} to{" "}
        <strong className="font-semibold">{to}</strong>.
      </p>
      {/* After the title, where focus lands, so screen readers reach it too. */}
      <p className="mt-2 text-center text-label font-normal text-ink-muted">
        Demo only: nothing was emailed. This is what you'd see next.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-5 text-ink-muted">
        <li>It can take a few minutes to arrive.</li>
        <li>Check your spam or promotions folder.</li>
        <li>It only works for a limited time, so use it soon.</li>
      </ul>
      <div className="mt-8 space-y-6">
        {unlock ? (
          <Button href={demoPaths.logIn} fullWidth>
            Back to log in
          </Button>
        ) : (
          <Button href={demoPaths.setPassword} fullWidth>
            I have it, set my password
          </Button>
        )}
        <ResendCountdown />
      </div>
      {!unlock && (
        <p className="mt-6 border-t border-line pt-6 text-center">
          <Link href={demoPaths.logIn}>Back to log in</Link>
        </p>
      )}
    </div>
  );
}
