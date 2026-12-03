import { Navigate, Route, Routes } from "react-router";
import { DemoLayout } from "./concepts/virtual-pagibig/DemoLayout.tsx";
import { DocsLayout } from "./concepts/virtual-pagibig/DocsLayout.tsx";
import { DemoHome } from "./concepts/virtual-pagibig/demo/Home.tsx";
import { NotInDemo } from "./concepts/virtual-pagibig/demo/NotInDemo.tsx";
import { ServiceMenu } from "./concepts/virtual-pagibig/demo/ServiceMenu.tsx";
import { Components } from "./concepts/virtual-pagibig/docs/Components.tsx";
import { DesignSystem } from "./concepts/virtual-pagibig/docs/DesignSystem.tsx";
import { Typography } from "./concepts/virtual-pagibig/docs/Typography.tsx";
import { ConceptsIndex } from "./pages/ConceptsIndex.tsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ConceptsIndex />} />
      <Route path="/virtual-pagibig">
        <Route index element={<Navigate to="demo" replace />} />
        <Route path="demo" element={<DemoLayout />}>
          <Route index element={<DemoHome />} />
          <Route path="not-in-demo" element={<NotInDemo />} />
          <Route path=":service" element={<ServiceMenu />} />
        </Route>
        <Route element={<DocsLayout />}>
          <Route path="design-system" element={<DesignSystem />} />
          <Route path="typography" element={<Typography />} />
          <Route path="components" element={<Components />} />
        </Route>
      </Route>
    </Routes>
  );
}
