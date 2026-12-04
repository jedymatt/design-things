import "@fontsource-variable/hanken-grotesk";
import { Outlet } from "react-router";
import { Disclaimer } from "./components/Disclaimer.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { SlimFooter } from "./components/SlimFooter.tsx";
import { AccountFlowProvider } from "./demo/AccountFlowProvider.tsx";
import { demoPaths } from "./demo/paths.ts";
import { useMoveToNewPage } from "./demo/useMoveToNewPage.ts";
import { footerGroups, headerLinks, loginHref } from "./site.ts";
import "./theme.css";

/**
 * The Virtual Pag-IBIG app: its theme and the disclaimer every visitor sees, around one of its
 * two layouts. Page changes are tracked here, above the layouts, so moving between them still
 * moves focus to the new title.
 */
export function DemoLayout() {
  useMoveToNewPage();

  return (
    <div className="vp isolate flex min-h-dvh flex-col bg-ground font-sans text-body text-ink">
      <Outlet />
      <Disclaimer />
    </div>
  );
}

/** Browsing pages: the header's links and Log in, and the full footer. */
export function GuestLayout() {
  return (
    <>
      <Header homeHref={demoPaths.home} links={headerLinks} loginHref={loginHref} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer groups={footerGroups} />
    </>
  );
}

/** Log in, Create account and their help pages: only the logo up top, the page centred, a slim footer. */
export function AuthLayout() {
  return (
    <>
      <Header homeHref={demoPaths.home} />
      <main className="wrap flex-1 py-10 sm:py-20">
        <AccountFlowProvider>
          <Outlet />
        </AccountFlowProvider>
      </main>
      <SlimFooter />
    </>
  );
}
