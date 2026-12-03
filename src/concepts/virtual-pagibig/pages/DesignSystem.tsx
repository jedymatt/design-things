import { PageNav } from "./PageNav.tsx";
import { ColourSection } from "./sections/ColourSection.tsx";
import { ComponentsSection } from "./sections/ComponentsSection.tsx";
import { SpacingSection } from "./sections/SpacingSection.tsx";

export function DesignSystem() {
  return (
    <>
      <PageNav />
      <div className="wrap py-12">
        <h1 className="text-title">Design system</h1>
        <p className="mt-3 max-w-[65ch] text-ink-muted">
          Direction A, “Civic navy”: the colours, spacing and components the public pages are built
          from. Small on purpose: one accent, one button pair, one link style.
        </p>
        <ColourSection />
        <SpacingSection />
        <ComponentsSection />
      </div>
    </>
  );
}
