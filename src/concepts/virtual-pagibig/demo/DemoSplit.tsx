import type { ReactNode } from "react";
import { HeroPanel } from "./HeroPanel.tsx";

/** The real site's page: content on the left, a picture on the right from 64rem. */
export function DemoSplit({ children }: { children: ReactNode }) {
  return (
    <div className="wrap grid gap-12 py-8 sm:py-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <div className="min-w-0">{children}</div>
      <HeroPanel />
    </div>
  );
}
