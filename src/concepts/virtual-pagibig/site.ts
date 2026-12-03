/** Header, footer and contact data for the concept's chrome. */

export type NavLink = { label: string; href: string };
export type LinkGroup = { title: string; links: NavLink[] };

export const demoHome = "/virtual-pagibig/demo";

// FAQs and Contact us join when those pages exist.
export const headerLinks: NavLink[] = [
  { label: "Pag-IBIG Fund website", href: "https://www.pagibigfund.gov.ph/" },
];

export const loginHref = "#log-in";

// The real agency's public contacts, so a lost visitor can reach them.
// The branch locator joins once its URL is confirmed.
export const contact = {
  hotline: "(02) 8724-4244",
  hotlineHref: "tel:+63287244244",
  email: "contactus@pagibigfund.gov.ph",
};

export const footerGroups: LinkGroup[] = [];
