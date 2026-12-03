import { Mail, Phone } from "lucide-react";
import { Link } from "../components/Link.tsx";
import { contact } from "../site.ts";

/** The FAQs page's panel in place of the photo: how to reach the agency. Shown at every width. */
export function ContactPanel() {
  return (
    <section
      aria-labelledby="contact-panel-title"
      data-tone="inverse"
      className="self-start rounded-panel bg-action p-6 text-on-action sm:p-8"
    >
      <h2 id="contact-panel-title" className="text-subhead">
        Questions? Contact us 24/7
      </h2>
      <ul className="mt-4 grid gap-3">
        <li className="flex items-center gap-3">
          <Phone aria-hidden className="size-5 shrink-0" strokeWidth={2} />
          <Link tone="inverse" href={contact.hotlineHref}>
            {contact.hotline}
          </Link>
        </li>
        <li className="flex items-center gap-3">
          <Mail aria-hidden className="size-5 shrink-0" strokeWidth={2} />
          <Link tone="inverse" href={`mailto:${contact.email}`} className="min-w-0 break-words">
            {contact.email}
          </Link>
        </li>
      </ul>
    </section>
  );
}
