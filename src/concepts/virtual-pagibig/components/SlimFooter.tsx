import { contact } from "../site.ts";
import { Link } from "./Link.tsx";

/** The auth pages' footer: one quiet band with the help contacts and the unofficial line. */
export function SlimFooter() {
  return (
    <footer className="border-t border-line py-6 text-label font-normal text-ink-muted">
      <div className="wrap grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <span>Need help?</span>
          <Link href={contact.hotlineHref}>{contact.hotline}</Link>
          <Link href={`mailto:${contact.email}`} className="min-w-0 break-words">
            {contact.email}
          </Link>
        </p>
        <p>Unofficial hobby concept. Not connected to Pag-IBIG Fund.</p>
      </div>
    </footer>
  );
}
