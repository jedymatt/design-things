import { createContext, useContext } from "react";

/** What the last help form said it would email. */
export type Sent = "temporary-password" | "unlock-link";

export type AccountFlow = {
  email: string | null;
  sent: Sent | null;
  remember: (email: string, sent: Sent) => void;
};

export const AccountFlowContext = createContext<AccountFlow | null>(null);

/** The email typed on Reset or Unlock, for the pages after it. See AccountFlowProvider. */
export function useAccountFlow(): AccountFlow {
  const flow = useContext(AccountFlowContext);
  if (!flow) throw new Error("useAccountFlow needs an AccountFlowProvider above it");
  return flow;
}

/** "juan.delacruz@gmail.com" → "j•••••@gmail.com"; null when it isn't shaped like an email. */
export function maskEmail(email: string): string | null {
  const at = email.indexOf("@");
  const name = email.slice(0, Math.max(at, 0));
  const domain = email.slice(at + 1);
  if (at < 0 || !name || !domain) return null;
  return `${name[0]}•••••@${domain}`;
}
