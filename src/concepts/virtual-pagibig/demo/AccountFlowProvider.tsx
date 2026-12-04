import { type ReactNode, useState } from "react";
import { AccountFlowContext, type Sent } from "./accountFlow.ts";

/**
 * Carries the email typed on Reset or Unlock to Check your email and Set your password.
 * Held in memory only: nothing is stored, and a reload forgets it.
 */
export function AccountFlowProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ email: string | null; sent: Sent | null }>({
    email: null,
    sent: null,
  });
  return (
    <AccountFlowContext value={{ ...state, remember: (email, sent) => setState({ email, sent }) }}>
      {children}
    </AccountFlowContext>
  );
}
