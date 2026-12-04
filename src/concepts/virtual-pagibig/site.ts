/** Header, footer and contact data for the concept's chrome. */

import { demoPaths } from "./demo/paths.ts";

export type NavLink = { label: string; href: string };
export type LinkGroup = { title: string; links: NavLink[] };

// Contact us isn't built: the real one leaves Virtual Pag-IBIG, so it opens the not-in-demo page.
export const headerLinks: NavLink[] = [
  { label: "Pag-IBIG Fund website", href: "https://www.pagibigfund.gov.ph/" },
  { label: "FAQs", href: demoPaths.faqs },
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

// The header hides its links below 64rem, so the footer carries them on every width.
export const footerGroups: LinkGroup[] = [{ title: "More", links: headerLinks }];

// The panel's photo is free under the Pexels licence; credit is optional but given.
export const heroPhotoCredit = {
  photographer: "Tran Nhu Tuan",
  photographerHref: "https://www.pexels.com/@kooldark/",
  photoHref:
    "https://www.pexels.com/photo/professional-woman-smiling-in-blue-business-suit-29995644/",
};
