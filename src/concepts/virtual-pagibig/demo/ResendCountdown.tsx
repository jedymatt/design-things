import { useEffect, useRef, useState } from "react";
import { Notice } from "../components/Notice.tsx";

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * "Didn't get it? Send again in 0:45", then a Send it again button. In the demo a resend only
 * restarts the countdown and says nothing was sent. The countdown itself isn't announced.
 * After a resend, focus moves to the line (the button is gone) and the notice is put back in
 * the status region, so it's announced on every resend, not just the first.
 */
export function ResendCountdown({ seconds = 45 }: { seconds?: number }) {
  const [left, setLeft] = useState(seconds);
  const [resends, setResends] = useState(0);
  const line = useRef<HTMLParagraphElement>(null);
  const counting = left > 0;

  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [counting]);

  return (
    <div className="space-y-4">
      <p ref={line} tabIndex={-1} className="text-ink-muted">
        {counting ? (
          <>Didn't get it? Send again in {clock(left)}</>
        ) : (
          <>
            Didn't get it?{" "}
            <button
              type="button"
              className="cursor-pointer font-medium text-action underline underline-offset-4"
              onClick={() => {
                setLeft(seconds);
                setResends((n) => n + 1);
                line.current?.focus();
              }}
            >
              Send it again
            </button>
          </>
        )}
      </p>
      <div role="status">
        {resends > 0 && (
          <Notice key={resends} tone="info">
            Demo only: nothing was sent.
          </Notice>
        )}
      </div>
    </div>
  );
}
