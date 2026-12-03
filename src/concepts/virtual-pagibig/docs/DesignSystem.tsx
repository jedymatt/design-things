import { ColourSection } from "./sections/ColourSection.tsx";
import { SpacingSection } from "./sections/SpacingSection.tsx";

export function DesignSystem() {
  return (
    <div className="wrap py-12">
      <h1 className="text-title">Design system</h1>
      <p className="mt-3 max-w-[65ch] text-ink-muted">
        Direction A, “Civic navy”: the colours, spacing and radius the demo is built from. Small on
        purpose: one accent, two radii, no shadows.
      </p>
      <ColourSection />
      <SpacingSection />
    </div>
  );
}
