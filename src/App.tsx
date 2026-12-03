import { Route, Routes } from "react-router";
import { ConceptLayout } from "./concepts/virtual-pagibig/ConceptLayout.tsx";
import { DesignSystem } from "./concepts/virtual-pagibig/pages/DesignSystem.tsx";
import { Example } from "./concepts/virtual-pagibig/pages/Example.tsx";
import { Typography } from "./concepts/virtual-pagibig/pages/Typography.tsx";
import { ConceptsIndex } from "./pages/ConceptsIndex.tsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ConceptsIndex />} />
      <Route path="/virtual-pagibig" element={<ConceptLayout />}>
        <Route path="design-system" element={<DesignSystem />} />
        <Route path="typography" element={<Typography />} />
        <Route path="example" element={<Example />} />
      </Route>
    </Routes>
  );
}
