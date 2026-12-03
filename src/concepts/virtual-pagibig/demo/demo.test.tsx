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

it("keeps the original's meaning in the reworded answers", () => {
  const answer = (question: string) => faqs.find((faq) => faq.question === question)!;
  expect(answer("How do I create an account with my Loyalty Card Plus?").answer).toBe(
    "This is the most convenient way.",
  );
  expect(answer("What can I do on Virtual Pag-IBIG?").list?.items).toContain(
    "View the status of your loan",
  );
});

it("lists the ten questions in the original order, all closed", () => {
  renderDemo(demoPaths.faqs);
  const rows = main().querySelectorAll("details");
  expect([...rows].map((row) => row.querySelector("summary")?.textContent)).toEqual(
    faqs.map((faq) => faq.question),
  );
  expect(rows).toHaveLength(10);
  for (const row of rows) expect(row.open).toBe(false);
});

it("opens an answer when its question is clicked", async () => {
  renderDemo(demoPaths.faqs);
  const first = main().querySelector("details")!;
  await userEvent.click(within(first).getByText(faqs[0].question));
  expect(first.open).toBe(true);
});

it("shows the contact panel on the FAQs page", () => {
  renderDemo(demoPaths.faqs);
  const panel = screen.getByRole("region", { name: "Questions? Contact us 24/7" });
  expect(hrefOf(within(panel).getByRole("link", { name: "(02) 8724-4244" }))).toBe(
    "tel:+63287244244",
  );
  expect(hrefOf(within(panel).getByRole("link", { name: "contactus@pagibigfund.gov.ph" }))).toBe(
    "mailto:contactus@pagibigfund.gov.ph",
  );
  expect(within(panel).getAllByRole("link")).toHaveLength(2);
});

it("keeps the unofficial label and the way back on the FAQs page", () => {
  renderDemo(demoPaths.faqs);
  expect(screen.getByText("Unofficial concept")).toBeTruthy();
  expect(hrefOf(screen.getByRole("link", { name: "All services" }))).toBe(demoPaths.home);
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
