import "@fontsource-variable/hanken-grotesk";
import { Outlet } from "react-router";
import { Disclaimer } from "./components/Disclaimer.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { demoPaths } from "./demo/paths.ts";
import { useMoveToNewPage } from "./demo/useMoveToNewPage.ts";
import { footerGroups, headerLinks, loginHref } from "./site.ts";
import "./theme.css";

/** The Virtual Pag-IBIG app: its header, footer and the disclaimer every visitor sees. */
export function DemoLayout() {
  useMoveToNewPage();

  return (
    <div className="vp isolate flex min-h-dvh flex-col bg-ground font-sans text-body text-ink">
      <Header homeHref={demoPaths.home} links={headerLinks} loginHref={loginHref} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer groups={footerGroups} />
      <Disclaimer />
    </div>
  );
}
