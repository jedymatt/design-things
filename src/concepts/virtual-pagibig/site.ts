/** Header, footer and contact data for the concept's chrome. */

import { demoPaths } from "./demo/paths.ts";

export type NavLink = { label: string; href: string };
export type LinkGroup = { title: string; links: NavLink[] };

// FAQs and Contact us aren't built: they open the not-in-demo page.
export const headerLinks: NavLink[] = [
  { label: "Pag-IBIG Fund website", href: "https://www.pagibigfund.gov.ph/" },
  { label: "FAQs", href: demoPaths.notInDemo },
  { label: "Contact us", href: demoPaths.notInDemo },
];

export const loginHref = demoPaths.logIn;

// The real agency's public contacts, so a lost visitor can reach them.
// The branch locator joins once its URL is confirmed.
export const contact = {
  hotline: "(02) 8724-4244",
  hotlineHref: "tel:+63287244244",
  email: "contactus@pagibigfund.gov.ph",
};

export const footerGroups: LinkGroup[] = [];
