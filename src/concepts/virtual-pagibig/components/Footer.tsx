import { Mail, Phone } from "lucide-react";
import { type LinkGroup, contact, heroPhotoCredit } from "../site.ts";
import { Link } from "./Link.tsx";

/** Compact footer on navy: help contacts, link groups, and the unofficial line. */
export function Footer({ groups }: { groups: LinkGroup[] }) {
  return (
    <footer data-tone="inverse" className="bg-action text-on-action">
      <div className="wrap grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-8 py-12">
        <section>
          <h2 className="text-subhead">Need help?</h2>
          <ul className="mt-4 space-y-3">
            <li className="flex items-center gap-3">
              <Phone aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
              <Link tone="inverse" href={contact.hotlineHref}>
                {contact.hotline}
              </Link>
            </li>
            <li className="flex items-center gap-3">
              <Mail aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
              <Link tone="inverse" href={`mailto:${contact.email}`} className="min-w-0 break-words">
                {contact.email}
              </Link>
            </li>
          </ul>
        </section>
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="text-subhead">{group.title}</h2>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link tone="inverse" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="border-t border-on-action/20">
        <div className="wrap space-y-1 py-6 text-label font-normal">
          <p>Unofficial hobby concept. Not connected to Pag-IBIG Fund.</p>
          <p>
            Photo by{" "}
            <Link tone="inverse" href={heroPhotoCredit.photographerHref}>
              {heroPhotoCredit.photographer}
            </Link>{" "}
            on{" "}
            <Link tone="inverse" href={heroPhotoCredit.photoHref}>
              Pexels
            </Link>
            , background removed.
          </p>
        </div>
      </div>
    </footer>
  );
}
