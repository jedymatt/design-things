import { Navigate, Route, Routes } from "react-router";
import { AuthLayout, DemoLayout, GuestLayout } from "./concepts/virtual-pagibig/DemoLayout.tsx";
import { DocsLayout } from "./concepts/virtual-pagibig/DocsLayout.tsx";
import { CheckEmail } from "./concepts/virtual-pagibig/demo/CheckEmail.tsx";
import { CreateAccount } from "./concepts/virtual-pagibig/demo/CreateAccount.tsx";
import { EmailRecovery } from "./concepts/virtual-pagibig/demo/EmailRecovery.tsx";
import { Faqs } from "./concepts/virtual-pagibig/demo/Faqs.tsx";
import { DemoHome } from "./concepts/virtual-pagibig/demo/Home.tsx";
import { LogIn } from "./concepts/virtual-pagibig/demo/LogIn.tsx";
import { NotInDemo } from "./concepts/virtual-pagibig/demo/NotInDemo.tsx";
import { ServiceMenu } from "./concepts/virtual-pagibig/demo/ServiceMenu.tsx";
import { SetPassword } from "./concepts/virtual-pagibig/demo/SetPassword.tsx";
import { TroubleLoggingIn } from "./concepts/virtual-pagibig/demo/TroubleLoggingIn.tsx";
import { UpdateRecords } from "./concepts/virtual-pagibig/demo/UpdateRecords.tsx";
import { demoPaths } from "./concepts/virtual-pagibig/demo/paths.ts";
import { Components } from "./concepts/virtual-pagibig/docs/Components.tsx";
import { DesignSystem } from "./concepts/virtual-pagibig/docs/DesignSystem.tsx";
import { Typography } from "./concepts/virtual-pagibig/docs/Typography.tsx";
import { ConceptsIndex } from "./pages/ConceptsIndex.tsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ConceptsIndex />} />
      <Route path="/virtual-pagibig">
        <Route index element={<Navigate to="design-system" replace />} />
        <Route path="demo" element={<DemoLayout />}>
          <Route element={<GuestLayout />}>
            <Route index element={<DemoHome />} />
            <Route path="update-records" element={<UpdateRecords />} />
            <Route path="faqs" element={<Faqs />} />
            <Route path="not-in-demo" element={<NotInDemo />} />
            <Route path=":service" element={<ServiceMenu />} />
            <Route path="*" element={<NotInDemo />} />
          </Route>
          <Route element={<AuthLayout />}>
            <Route path="log-in" element={<LogIn />} />
            <Route path="create-account" element={<CreateAccount />} />
            <Route path="trouble-logging-in" element={<TroubleLoggingIn />} />
            <Route path="reset-password" element={<EmailRecovery kind="reset" />} />
            <Route path="unlock-account" element={<EmailRecovery kind="unlock" />} />
            <Route path="check-email" element={<CheckEmail />} />
            <Route path="set-password" element={<SetPassword />} />
          </Route>
        </Route>
        <Route element={<DocsLayout />}>
          <Route path="design-system" element={<DesignSystem />} />
          <Route path="typography" element={<Typography />} />
          <Route path="components" element={<Components />} />
        </Route>
        <Route path="*" element={<Navigate to={demoPaths.notInDemo} replace />} />
      </Route>
    </Routes>
  );
}
