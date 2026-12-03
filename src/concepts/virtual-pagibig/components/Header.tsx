import type { NavLink } from "../site.ts";
import { Anchor } from "./Anchor.tsx";
import { Button } from "./Button.tsx";
import { Link } from "./Link.tsx";
import { Logo } from "./Logo.tsx";

const MAX_LINKS = 3;

type HeaderProps = { homeHref: string; links: NavLink[]; loginHref: string };

/** Logo, the unofficial label, and one action. No menu: other links live in the footer on phones. */
export function Header({ homeHref, links, loginHref }: HeaderProps) {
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
          <Button href={loginHref}>Log in</Button>
        </nav>
      </div>
    </header>
  );
}
