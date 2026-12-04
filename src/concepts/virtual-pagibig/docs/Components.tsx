import { CreditCard, FileText, HandCoins, House } from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../components/Accordion.tsx";
import { Button } from "../components/Button.tsx";
import { DISCLAIMER_STORAGE_KEY, Disclaimer } from "../components/Disclaimer.tsx";
import { Link } from "../components/Link.tsx";
import { Notice } from "../components/Notice.tsx";
import { Panel } from "../components/Panel.tsx";
import { Select } from "../components/Select.tsx";
import { TaskList, TaskRow } from "../components/TaskList.tsx";
import { TextField } from "../components/TextField.tsx";

function Example({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="border-t border-line pt-6">
      <h2 id={id} className="text-subhead">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** One state of a component, held still so it can be seen without a mouse or keyboard. */
function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="grid gap-2">
      {children}
      <figcaption className="text-label font-normal text-ink-muted">{label}</figcaption>
    </figure>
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

export function Components() {
  return (
    <div className="wrap py-12">
      <h1 className="text-title">Components</h1>
      <p className="mt-3 max-w-[65ch] text-ink-muted">
        Everything the demo is built from, with its states. Only these: nothing gets a variant
        unless a page needs it.
      </p>

      <div className="mt-8 space-y-10">
        <Example title="Buttons">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-x-4 gap-y-6">
              <State label="Default">
                <Button>Create account</Button>
              </State>
              <State label="Hover">
                <Button className="bg-action-hover">Create account</Button>
              </State>
              <State label="Pressed">
                <Button className="translate-y-px bg-action-hover">Create account</Button>
              </State>
              <State label="Focus">
                <Button className="outline-3 outline-offset-2 outline-action">
                  Create account
                </Button>
              </State>
              <State label="Disabled">
                <Button disabled>Create account</Button>
              </State>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-6">
              <State label="Default">
                <Button variant="secondary">Log in</Button>
              </State>
              <State label="Hover">
                <Button variant="secondary" className="bg-tint">
                  Log in
                </Button>
              </State>
              <State label="Pressed">
                <Button variant="secondary" className="translate-y-px bg-tint">
                  Log in
                </Button>
              </State>
              <State label="Focus">
                <Button variant="secondary" className="outline-3 outline-offset-2 outline-action">
                  Log in
                </Button>
              </State>
              <State label="Disabled">
                <Button variant="secondary" disabled>
                  Log in
                </Button>
              </State>
            </div>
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
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-6">
            <State label="Default">
              <Link href="#components">Branch locator</Link>
            </State>
            <State label="Focus">
              <Link href="#components" className="outline-3 outline-offset-2 outline-action">
                Branch locator
              </Link>
            </State>
          </div>
        </Example>

        <Example title="Text field">
          <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
            <TextField label="Email address" type="email" autoComplete="email" />
            <State label="Focus">
              <TextField label="Last name" className="outline-3 outline-offset-2 outline-action" />
            </State>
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
              label="Pag-IBIG MID No."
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

        <Example title="Accordion">
          <p className="max-w-[65ch] text-ink-muted">
            Questions that fold open, on Base UI’s Accordion. Closed answers stay findable with the
            browser’s find in page.
          </p>
          <Accordion multiple className="mt-4 max-w-[45rem]">
            <AccordionItem>
              <AccordionTrigger>What is Virtual Pag-IBIG?</AccordionTrigger>
              <AccordionPanel>
                The Virtual Pag-IBIG is Pag-IBIG Fund’s online service facility.
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>How can I access the Virtual Pag-IBIG?</AccordionTrigger>
              <AccordionPanel>
                Using just your smartphone or computer with internet connection.
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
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
    </div>
  );
}
