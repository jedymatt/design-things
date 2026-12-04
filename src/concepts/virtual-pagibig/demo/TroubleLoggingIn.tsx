import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/Button.tsx";
import { ChoiceCards } from "../components/ChoiceCards.tsx";
import { Link } from "../components/Link.tsx";
import { contact } from "../site.ts";
import { demoPaths } from "./paths.ts";

type Problem = "forgot" | "temporary" | "locked";

const problems: { value: Problem; title: string; description: string }[] = [
  {
    value: "forgot",
    title: "I forgot my password",
    description: "We'll email you a temporary password.",
  },
  {
    value: "temporary",
    title: "I have a temporary password",
    description: "Set your own password to finish setting up your account.",
  },
  {
    value: "locked",
    title: "My account is locked",
    description: "This happens after too many wrong tries. We'll email you how to unlock it.",
  },
];

const nextPage: Record<Problem, string> = {
  forgot: demoPaths.resetPassword,
  temporary: demoPaths.setPassword,
  locked: demoPaths.unlockAccount,
};

/** One page for every way back in: pick what's happening, then Continue. Nothing is typed or sent. */
export function TroubleLoggingIn() {
  const [problem, setProblem] = useState<Problem>("forgot");
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-[26rem]">
      <Link href={demoPaths.logIn}>← Back to log in</Link>
      <h1 className="mt-6 text-center text-title">Trouble logging in?</h1>
      <p className="mt-2 text-center text-ink-muted">
        Choose what's happening and we'll help you get back in.
      </p>
      <form
        className="mt-8 space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          void navigate(nextPage[problem]);
        }}
      >
        <ChoiceCards
          legend="What's happening?"
          options={problems}
          value={problem}
          onValueChange={setProblem}
        />
        <Button type="submit" fullWidth>
          Continue
        </Button>
      </form>
      <p className="mt-6 rounded-panel bg-tint p-4 text-label font-normal">
        Can't open your email anymore? Call{" "}
        <Link href={contact.hotlineHref} className="whitespace-nowrap">
          {contact.hotline}
        </Link>{" "}
        and we'll help you change it.
      </p>
    </div>
  );
}
