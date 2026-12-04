import type { NavLink } from "../site.ts";
import { Anchor } from "./Anchor.tsx";
import { Button } from "./Button.tsx";
import { Link } from "./Link.tsx";
import { Logo } from "./Logo.tsx";

const MAX_LINKS = 3;

type HeaderProps = { homeHref: string; links?: NavLink[]; loginHref?: string };

/**
 * Logo, the unofficial label, and one action. No menu: other links live in the footer on phones.
 * Without links or an action (the auth pages) it is just the logo and the label.
 */
export function Header({ homeHref, links = [], loginHref }: HeaderProps) {
  return (
    <header className="border-b border-line bg-ground">
      <div className="wrap flex h-16 items-center gap-4">
        <Anchor href={homeHref} className="min-w-0">
          <Logo
            caption={
              <span className="text-label whitespace-nowrap text-ink-muted sm:rounded-control sm:border sm:border-line sm:px-2">
                Unofficial concept
              </span>
            }
          />
        </Anchor>
        {(links.length > 0 || loginHref) && (
          <nav aria-label="Main" className="ml-auto flex shrink-0 items-center gap-6">
            {links.length > 0 && (
              <ul className="hidden items-center gap-6 lg:flex">
                {links.slice(0, MAX_LINKS).map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            )}
            {loginHref && <Button href={loginHref}>Log in</Button>}
          </nav>
        )}
      </div>
    </header>
  );
}
