import { Route, Routes } from "react-router";
import { ConceptsIndex } from "./pages/ConceptsIndex.tsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ConceptsIndex />} />
    </Routes>
  );
}
