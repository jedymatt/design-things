import "@fontsource-variable/hanken-grotesk";
import { Outlet } from "react-router";
import { Disclaimer } from "./components/Disclaimer.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { footerGroups, headerLinks, loginHref } from "./site.ts";
import "./theme.css";

export function ConceptLayout() {
  return (
    <div className="vp flex min-h-dvh flex-col bg-ground font-sans text-body text-ink">
      <Header links={headerLinks} loginHref={loginHref} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer groups={footerGroups} />
      <Disclaimer />
    </div>
  );
}
