import { CreditCard, FileText, HandCoins, House } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "../../components/Button.tsx";
import { DISCLAIMER_STORAGE_KEY, Disclaimer } from "../../components/Disclaimer.tsx";
import { Link } from "../../components/Link.tsx";
import { Notice } from "../../components/Notice.tsx";
import { Panel } from "../../components/Panel.tsx";
import { Select } from "../../components/Select.tsx";
import { TaskList, TaskRow } from "../../components/TaskList.tsx";
import { TextField } from "../../components/TextField.tsx";

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-6">
      <h3 className="text-subhead">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function DisclaimerDemo() {
  const [shown, setShown] = useState(0);

  const show = () => {
    try {
      sessionStorage.removeItem(DISCLAIMER_STORAGE_KEY);
    } catch {
      // Storage blocked: the disclaimer opens anyway.
    }
    setShown((n) => n + 1);
  };

  return (
    <>
      <Button variant="secondary" onClick={show}>
        Show the disclaimer
      </Button>
      {shown > 0 && <Disclaimer key={shown} />}
    </>
  );
}

export function ComponentsSection() {
  return (
    <section aria-labelledby="components" className="mt-16">
      <h2 id="components" className="text-heading">
        Components
      </h2>
      <p className="mt-2 max-w-[65ch] text-ink-muted">
        Only these. Nothing gets a variant unless a page needs it.
      </p>

      <div className="mt-8 space-y-10">
        <Example title="Buttons">
          <div className="flex flex-wrap gap-3">
            <Button>Create account</Button>
            <Button variant="secondary">Log in</Button>
            <Button disabled>Create account</Button>
            <Button variant="secondary" disabled>
              Log in
            </Button>
          </div>
          <p className="mt-4 text-label font-normal text-ink-muted">
            Full width when stacked on a phone
          </p>
          <div className="mt-2 max-w-[360px] space-y-2">
            <Button fullWidth>Create account</Button>
            <Button variant="secondary" fullWidth>
              Log in
            </Button>
          </div>
        </Example>

        <Example title="Link">
          <p className="max-w-[65ch]">
            Links are always underlined, like this one:{" "}
            <Link href="#components">read how to find your MID number</Link>.
          </p>
        </Example>

        <Example title="Text field">
          <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
            <TextField label="Email address" type="email" autoComplete="email" />
            <TextField
              label="Pag-IBIG MID No."
              hint="12 digits, on your Loyalty Card or payslip"
              inputMode="numeric"
            />
            <TextField
              label="Mobile number"
              defaultValue="0917 123"
              error="Enter your 11-digit mobile number"
              inputMode="tel"
            />
            <TextField
              label="Pag-IBIG MID No. "
              hint="12 digits, on your Loyalty Card or payslip"
              defaultValue="1210-4587"
              error="Enter all 12 digits of your MID number"
              inputMode="numeric"
            />
          </div>
        </Example>

        <Example title="Select">
          <div className="max-w-sm">
            <Select label="What do you want to update?" defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>Mobile number</option>
              <option>Email address</option>
              <option>Home address</option>
            </Select>
          </div>
        </Example>

        <Example title="Task list">
          <div className="max-w-xl">
            <TaskList>
              <TaskRow href="#pay" icon={CreditCard} title="Pay contributions and loans" />
              <TaskRow href="#loan" icon={House} title="Apply for a loan" />
              <TaskRow
                href="#records"
                icon={FileText}
                title="View your records"
                description="Contributions, loans and payments"
              />
              <TaskRow
                href="#claim"
                icon={HandCoins}
                title="Claim your savings"
                description="Get your regular and MP2 savings back when your membership matures or you retire"
              />
            </TaskList>
          </div>
        </Example>

        <Example title="Panel">
          <Panel className="max-w-sm">
            <p className="text-label text-ink-muted">MP2 savings balance</p>
            <p className="mt-1 text-title tabular-nums">₱ 48,250.00</p>
            <p className="text-label font-normal text-ink-muted">Updated 2 Dec 2026</p>
          </Panel>
        </Example>

        <Example title="Notices">
          <div className="grid max-w-3xl gap-3 sm:grid-cols-2">
            <Notice tone="info" title="Have your MID number ready">
              It is on your Loyalty Card or payslip.
            </Notice>
            <Notice tone="success" title="Mobile number updated">
              We will send codes to the new number from now on.
            </Notice>
            <Notice tone="warning" title="Payment still processing">
              It can take up to 3 working days to show in your records.
            </Notice>
            <Notice tone="danger" title="We could not find that MID number">
              Check the 12 digits and try again.
            </Notice>
          </div>
        </Example>

        <Example title="Dialog">
          <DisclaimerDemo />
        </Example>
      </div>
    </section>
  );
}
