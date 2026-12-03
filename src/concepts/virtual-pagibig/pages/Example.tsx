import { CreditCard, FileText, House } from "lucide-react";
import { Button } from "../components/Button.tsx";
import { Link } from "../components/Link.tsx";
import { Panel } from "../components/Panel.tsx";
import { TaskList, TaskRow } from "../components/TaskList.tsx";
import { TextField } from "../components/TextField.tsx";
import { PageNav } from "./PageNav.tsx";

/** The mockup picked in direction A, rebuilt from the real components. */
export function Example() {
  return (
    <>
      <PageNav />
      <div className="wrap py-8 sm:py-12">
        <div className="mx-auto max-w-md">
          <p className="text-label text-ink-muted">Lingkod Pag-IBIG, 24/7</p>
          <h1 className="mt-2 text-title">
            Pay, apply and check your <span className="whitespace-nowrap">Pag-IBIG</span> records
            online
          </h1>
          <p className="mt-3 text-ink-muted">
            No queue, no branch visit. Sign in with your MID number.
          </p>
          <div className="mt-6 grid gap-2 min-[22.5rem]:grid-cols-2">
            <Button href="#create-account" fullWidth>
              Create account
            </Button>
            <Button href="#log-in" variant="secondary" fullWidth>
              Log in
            </Button>
          </div>

          <div className="mt-8">
            <TaskList>
              <TaskRow href="#pay" icon={CreditCard} title="Pay contributions and loans" />
              <TaskRow href="#loan" icon={House} title="Apply for a loan" />
              <TaskRow href="#records" icon={FileText} title="View your records" />
            </TaskList>
          </div>

          <Panel className="mt-6">
            <p className="text-label text-ink-muted">MP2 savings balance</p>
            <p className="mt-1 text-title tabular-nums">₱ 48,250.00</p>
            <p className="text-label font-normal text-ink-muted">Updated 2 Dec 2026</p>
          </Panel>

          {/* A concept: the form sends nothing anywhere. */}
          <form className="mt-6" onSubmit={(event) => event.preventDefault()}>
            <TextField
              label="Pag-IBIG MID No."
              hint="12 digits, on your Loyalty Card or payslip"
              inputMode="numeric"
              autoComplete="off"
            />
          </form>
          <p className="mt-3">
            <Link href="#find-mid">I don’t know my MID number</Link>
          </p>
        </div>
      </div>
    </>
  );
}
