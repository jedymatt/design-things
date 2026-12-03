import type { ReactNode } from "react";
import { Button } from "../components/Button.tsx";
import { Link } from "../components/Link.tsx";
import { Panel } from "../components/Panel.tsx";
import { BackToServices } from "./BackToServices.tsx";
import { demoPaths } from "./paths.ts";

/** The real site's three ways to make an account, as cards without the agency's photos. */
export function CreateAccount() {
  return (
    <div className="wrap py-8 sm:py-12">
      <BackToServices />
      <h1 className="mt-6 text-title">Create your account</h1>
      <p className="mt-3 text-ink-muted">Choose how to start.</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <Way title="With your Loyalty Card Plus" action="Start with my card" />
        <Way title="Create it online" action="Start online" />
        <Way title="If you work overseas (OFW)" action="Start as an OFW" />
      </div>
      <p className="mt-8">
        Already have an account? <Link href={demoPaths.logIn}>Log in</Link>
      </p>
    </div>
  );
}

function Way({ title, action }: { title: string; action: ReactNode }) {
  return (
    <Panel className="flex flex-col items-start gap-6">
      <h2 className="text-subhead">{title}</h2>
      <Button href={demoPaths.notInDemo} className="mt-auto">
        {action}
      </Button>
    </Panel>
  );
}
