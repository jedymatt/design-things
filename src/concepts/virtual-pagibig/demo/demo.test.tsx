import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, it, vi } from "vite-plus/test";
import { AppRoutes } from "../../../App.tsx";
import { DISCLAIMER_STORAGE_KEY } from "../components/Disclaimer.tsx";
import { faqs } from "./faqs.ts";
import { demoPaths } from "./paths.ts";
import { servicePath, services } from "./services.ts";

function renderDemo(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

const hrefOf = (element: HTMLElement) => element.getAttribute("href");
const main = () => screen.getByRole("main");

// The disclaimer has its own tests; here it is already acknowledged.
beforeEach(() => {
  sessionStorage.clear();
  sessionStorage.setItem(DISCLAIMER_STORAGE_KEY, "1");
});
afterEach(() => vi.restoreAllMocks());

it("lists the six services on the home, in the original order", () => {
  renderDemo(demoPaths.home);
  const links = within(screen.getByRole("list", { name: "Services" })).getAllByRole("link");
  expect(links.map((link) => link.textContent)).toEqual([
    "Be a member",
    "Pay online",
    "Apply for and manage loans",
    "View records",
    "Update records",
    "Claim Pag-IBIG savings",
  ]);
  expect(links.map(hrefOf)).toEqual([
    "/virtual-pagibig/demo/be-a-member",
    "/virtual-pagibig/demo/pay-online",
    "/virtual-pagibig/demo/loans",
    "/virtual-pagibig/demo/view-records",
    "/virtual-pagibig/demo/update-records",
    "/virtual-pagibig/demo/claim-savings",
  ]);
});

it("offers create account and log in under the services", () => {
  renderDemo(demoPaths.home);
  expect(hrefOf(within(main()).getByRole("link", { name: "Create account" }))).toBe(
    demoPaths.createAccount,
  );
  expect(hrefOf(within(main()).getByRole("link", { name: "Log in" }))).toBe(demoPaths.logIn);
});

it("drops the mockup's balance and MID field from the home", () => {
  renderDemo(demoPaths.home);
  expect(screen.queryByText(/₱/)).toBeNull();
  expect(screen.queryByLabelText(/MID/)).toBeNull();
});

it.each(services)("lists the $title options, each to the not-in-demo page", (service) => {
  renderDemo(servicePath(service.slug));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(service.title);
  const options = within(screen.getByRole("list", { name: service.title })).getAllByRole("link");
  expect(options).toHaveLength(service.options.length);
  for (const option of options) expect(hrefOf(option)).toBe(demoPaths.notInDemo);
  expect(hrefOf(screen.getByRole("link", { name: "All services" }))).toBe(demoPaths.home);
});

it("opens a service from the home inside the app", async () => {
  renderDemo(demoPaths.home);
  await userEvent.click(screen.getByRole("link", { name: "Pay online" }));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Pay online");
});

it("shows the not-in-demo page for an unknown demo address", () => {
  renderDemo("/virtual-pagibig/demo/nope");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("This part isn’t in the demo");
  expect(hrefOf(screen.getByRole("link", { name: "Go to the real Virtual Pag-IBIG" }))).toBe(
    "https://www.pagibigfundservices.com/virtualpagibig/",
  );
});

it("opens the FAQs page from the header inside the app", async () => {
  renderDemo(demoPaths.home);
  const header = screen.getByRole("banner");
  const faqsLink = within(header).getByRole("link", { name: "FAQs" });
  expect(hrefOf(faqsLink)).toBe("/virtual-pagibig/demo/faqs");
  await userEvent.click(faqsLink);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Frequently asked questions");
});

it("still links Contact us in the header to the not-in-demo page", () => {
  renderDemo(demoPaths.home);
  const header = screen.getByRole("banner");
  expect(hrefOf(within(header).getByRole("link", { name: "Contact us" }))).toBe(
    demoPaths.notInDemo,
  );
  expect(hrefOf(within(header).getByRole("link", { name: "Log in" }))).toBe(demoPaths.logIn);
});

it("links FAQs in the footer too, since the header hides its links on phones", () => {
  renderDemo(demoPaths.home);
  const footer = screen.getByRole("contentinfo");
  expect(hrefOf(within(footer).getByRole("link", { name: "FAQs" }))).toBe(demoPaths.faqs);
});

it("copies the original answers word for word", async () => {
  renderDemo(demoPaths.faqs);
  await userEvent.click(screen.getByRole("button", { name: "What is Virtual Pag-IBIG?" }));
  expect(
    screen.getByText(
      "The Virtual Pag-IBIG is Pag-IBIG Fund’s online service facility that allows you to safely and conveniently access Pag-IBIG Fund’s services anytime, anywhere using just your smartphone or computer with internet connection.",
    ),
  ).toBeTruthy();
});

it("makes the web addresses in the answers clickable", async () => {
  renderDemo(demoPaths.faqs);
  await userEvent.click(
    screen.getByRole("button", { name: "How can I access the Virtual Pag-IBIG?" }),
  );
  expect(hrefOf(within(main()).getByRole("link", { name: "www.pagibigfund.gov.ph" }))).toBe(
    "https://www.pagibigfund.gov.ph",
  );
  expect(
    hrefOf(
      within(main()).getByRole("link", { name: "www.pagibigfundservices.com/virtualpagibig/" }),
    ),
  ).toBe("https://www.pagibigfundservices.com/virtualpagibig/");
  expect(screen.getByText(/to directly access Virtual Pag-IBIG\./)).toBeTruthy();
});

it("shows how-to answers as numbered steps with their details listed under each step", async () => {
  renderDemo(demoPaths.faqs);
  const question = "How do I create a Virtual Pag-IBIG account using my Loyalty Card Plus?";
  await userEvent.click(screen.getByRole("button", { name: question }));
  const steps = within(main()).getByRole("list", { name: "Steps" });
  expect(steps.tagName).toBe("OL");
  const firstStep = within(steps).getAllByRole("listitem")[0];
  expect(within(firstStep).getByRole("list").tagName).toBe("UL");
  expect(within(firstStep).getByText("Pag-IBIG Fund Membership ID (MID) Number")).toBeTruthy();
});

it("lists the ten questions in the original order, all closed, as level-2 headings", () => {
  renderDemo(demoPaths.faqs);
  const rows = within(main()).getAllByRole("button");
  expect(rows.map((row) => row.textContent)).toEqual(faqs.map((faq) => faq.question));
  expect(rows).toHaveLength(10);
  for (const row of rows) expect(row.getAttribute("aria-expanded")).toBe("false");
  expect(within(main()).getAllByRole("heading", { level: 2 })).toHaveLength(10);
});

it("opens an answer when its question is clicked", async () => {
  renderDemo(demoPaths.faqs);
  const first = within(main()).getAllByRole("button")[0];
  await userEvent.click(first);
  expect(first.getAttribute("aria-expanded")).toBe("true");
});

it("leaves the contacts to the footer on the FAQs page", () => {
  renderDemo(demoPaths.faqs);
  expect(within(main()).queryByRole("link", { name: "(02) 8724-4244" })).toBeNull();
  expect(within(main()).queryByRole("link", { name: "contactus@pagibigfund.gov.ph" })).toBeNull();
});

it("lays out FAQs as an information page: a navy title band, no guest photo", () => {
  renderDemo(demoPaths.faqs);
  const title = screen.getByRole("heading", { level: 1 });
  expect(title.closest("[data-tone='inverse']")).not.toBeNull();
  expect(main().querySelector("img")).toBeNull();
});

it("keeps the unofficial label on the FAQs page", () => {
  renderDemo(demoPaths.faqs);
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
});

it("moves focus to the new page's title and scrolls to the top after a page change", async () => {
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  renderDemo(demoPaths.home);
  await userEvent.click(screen.getByRole("link", { name: "Pay online" }));
  expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1 }));
  expect(document.activeElement?.textContent).toBe("Pay online");
  expect(scrollTo).toHaveBeenCalledWith(0, 0);
});

it("leaves focus alone on the first page load", () => {
  renderDemo(demoPaths.home);
  expect(document.activeElement).not.toBe(screen.getByRole("heading", { level: 1 }));
});

it("shows the stock photo of a smiling officer beside the content", () => {
  renderDemo(demoPaths.home);
  const panel = document.querySelector("main div[aria-hidden='true']");
  expect(panel?.querySelector("img")?.getAttribute("src")).toContain("stock-hero");
});

it("credits the photographer and Pexels in the footer", () => {
  renderDemo(demoPaths.home);
  const footer = screen.getByRole("contentinfo");
  expect(hrefOf(within(footer).getByRole("link", { name: "Tran Nhu Tuan" }))).toBe(
    "https://www.pexels.com/@kooldark/",
  );
  expect(hrefOf(within(footer).getByRole("link", { name: "Pexels" }))).toBe(
    "https://www.pexels.com/photo/professional-woman-smiling-in-blue-business-suit-29995644/",
  );
});

it.each(["/virtual-pagibig/demo/pay-online/housing-loan", "/virtual-pagibig/nope"])(
  "shows the not-in-demo page, not a blank page, for %s",
  (path) => {
    renderDemo(path);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "This part isn’t in the demo",
    );
    expect(screen.getByText("Unofficial concept")).toBeTruthy();
  },
);

it("leaves focus and scroll alone on the first page load under StrictMode too", () => {
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  render(
    <StrictMode>
      <MemoryRouter initialEntries={[demoPaths.home]}>
        <AppRoutes />
      </MemoryRouter>
    </StrictMode>,
  );
  expect(document.activeElement).not.toBe(screen.getByRole("heading", { level: 1 }));
  expect(scrollTo).not.toHaveBeenCalled();
});

it.each([
  demoPaths.logIn,
  demoPaths.createAccount,
  demoPaths.resetPassword,
  demoPaths.unlockAccount,
  demoPaths.checkEmail,
  demoPaths.troubleLoggingIn,
  demoPaths.setPassword,
])("puts %s in the auth layout: only the logo up top, no photo, a slim footer", (path) => {
  renderDemo(path);
  const header = screen.getByRole("banner");
  expect(within(header).getAllByRole("link")).toHaveLength(1);
  expect(within(header).getByText("Unofficial concept")).toBeTruthy();
  expect(main().querySelector("img")).toBeNull();
  const footer = screen.getByRole("contentinfo");
  expect(within(footer).getByRole("link", { name: "(02) 8724-4244" })).toBeTruthy();
  expect(within(footer).getByRole("link", { name: "contactus@pagibigfund.gov.ph" })).toBeTruthy();
  expect(within(footer).getByText(/not connected to pag-ibig fund/i)).toBeTruthy();
  expect(within(footer).queryByRole("heading", { name: "More" })).toBeNull();
  expect(within(footer).queryByRole("link", { name: "Tran Nhu Tuan" })).toBeNull();
});

it.each([demoPaths.logIn, demoPaths.createAccount])(
  "leaves the way home to the logo on %s, with no All services link",
  (path) => {
    renderDemo(path);
    expect(within(main()).queryByRole("link", { name: "All services" })).toBeNull();
    expect(hrefOf(screen.getByRole("link", { name: /virtual pag-ibig/i }))).toBe(demoPaths.home);
  },
);

it("moves focus to the new title when going into the auth layout and back out", async () => {
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  renderDemo(demoPaths.home);
  await userEvent.click(within(main()).getByRole("link", { name: "Log in" }));
  expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1, name: "Log in" }));
  await userEvent.click(screen.getByRole("link", { name: /virtual pag-ibig/i }));
  expect(document.activeElement?.tagName).toBe("H1");
  expect(scrollTo).toHaveBeenCalledTimes(2);
});
