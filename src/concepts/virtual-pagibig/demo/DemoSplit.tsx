import type { ReactNode } from "react";
import { HeroPanel } from "./HeroPanel.tsx";

type DemoSplitProps = { children: ReactNode; aside?: ReactNode };

/** The real site's page: content on the left, a picture (or `aside`) on the right from 64rem. */
export function DemoSplit({ children, aside = <HeroPanel /> }: DemoSplitProps) {
  return (
    <div className="wrap grid gap-12 py-8 sm:py-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <div className="min-w-0">{children}</div>
      {aside}
    </div>
  );
}
