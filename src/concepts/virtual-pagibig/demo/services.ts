import {
  CreditCard,
  FileText,
  HandCoins,
  House,
  IdCard,
  type LucideIcon,
  UserPen,
} from "lucide-react";
import { demoPaths } from "./paths.ts";

export type ServiceSlug = "be-a-member" | "pay-online" | "loans" | "view-records" | "claim-savings";

export type Service = {
  slug: ServiceSlug;
  title: string;
  icon: LucideIcon;
  options: { title: string; description?: string }[];
};

/** The services that open a menu of options, as on the real site. */
export const services: Service[] = [
  {
    slug: "be-a-member",
    title: "Be a member",
    icon: IdCard,
    options: [
      { title: "Register" },
      { title: "Verify your MID number" },
      { title: "Apply for MP2 savings" },
    ],
  },
  {
    slug: "pay-online",
    title: "Pay online",
    icon: CreditCard,
    options: [
      { title: "Regular savings", description: "Mandatory contribution" },
      { title: "MP2 savings", description: "Voluntary savings" },
      { title: "Housing loan" },
      { title: "Housing loan processing fee" },
      { title: "Multi-purpose loan" },
      { title: "Calamity loan" },
    ],
  },
  {
    slug: "loans",
    title: "Apply for and manage loans",
    icon: House,
    options: [
      { title: "Apply for a short-term loan" },
      { title: "Apply for a housing loan" },
      { title: "Apply for a home equity appreciation loan" },
      { title: "Authorize housing loan validation" },
      { title: "View your loan status" },
      { title: "Apply for a loan moratorium" },
    ],
  },
  {
    slug: "view-records",
    title: "View records",
    icon: FileText,
    options: [{ title: "View your savings records" }, { title: "View your loan records" }],
  },
  {
    slug: "claim-savings",
    title: "Claim Pag-IBIG savings",
    icon: HandCoins,
    options: [
      { title: "Regular savings maturity" },
      { title: "MP2 savings maturity" },
      { title: "Retirement" },
      { title: "Optional withdrawal" },
      { title: "Check the status of a claim" },
    ],
  },
];

export function servicePath(slug: ServiceSlug): string {
  return `${demoPaths.home}/${slug}`;
}

function task(slug: ServiceSlug) {
  const { title, icon } = services.find((service) => service.slug === slug)!;
  return { title, icon, href: servicePath(slug) };
}

/** The home's list, in the real site's order. Update records is a form, not a menu. */
export const homeTasks: { title: string; icon: LucideIcon; href: string }[] = [
  task("be-a-member"),
  task("pay-online"),
  task("loans"),
  task("view-records"),
  { title: "Update records", icon: UserPen, href: demoPaths.updateRecords },
  task("claim-savings"),
];
