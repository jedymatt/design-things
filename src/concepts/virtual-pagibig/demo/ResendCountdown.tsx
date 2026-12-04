import { useEffect, useState } from "react";
import { Notice } from "../components/Notice.tsx";

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * "Didn't get it? Send again in 0:45", then a Send it again button. In the demo a resend only
 * restarts the countdown and says nothing was sent. The countdown itself isn't announced.
 */
export function ResendCountdown({ seconds = 45 }: { seconds?: number }) {
  const [left, setLeft] = useState(seconds);
  const [resent, setResent] = useState(false);
  const counting = left > 0;

  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [counting]);

  return (
    <div className="space-y-4">
      {counting ? (
        <p className="text-ink-muted">Didn't get it? Send again in {clock(left)}</p>
      ) : (
        <p className="text-ink-muted">
          Didn't get it?{" "}
          <button
            type="button"
            className="cursor-pointer font-medium text-action underline underline-offset-4"
            onClick={() => {
              setLeft(seconds);
              setResent(true);
            }}
          >
            Send it again
          </button>
        </p>
      )}
      <div role="status">{resent && <Notice tone="info">Demo only: nothing was sent.</Notice>}</div>
    </div>
  );
}
