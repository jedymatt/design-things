import { Button } from "../components/Button.tsx";
import { BackToServices } from "./BackToServices.tsx";
import { DemoSplit } from "./DemoSplit.tsx";

/** Where every option past the screenshots leads. */
export function NotInDemo() {
  return (
    <DemoSplit>
      <BackToServices />
      <h1 className="mt-6 text-title">This part isn’t in the demo</h1>
      <p className="mt-3 text-ink-muted">
        The demo covers the main pages only. To do this for real, use the official Virtual Pag-IBIG.
      </p>
      <Button href="https://www.pagibigfundservices.com/virtualpagibig/" className="mt-6">
        Go to the real Virtual Pag-IBIG
      </Button>
    </DemoSplit>
  );
}
