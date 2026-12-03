import "@fontsource-variable/hanken-grotesk";
import { Outlet } from "react-router";
import { Disclaimer } from "./components/Disclaimer.tsx";
import "./theme.css";

export function ConceptLayout() {
  return (
    <div className="vp min-h-dvh bg-ground font-sans text-body text-ink">
      <main>
        <Outlet />
      </main>
      <Disclaimer />
    </div>
  );
}
