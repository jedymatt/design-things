import { Link } from "../components/Link.tsx";
import { Select } from "../components/Select.tsx";
import { TextField } from "../components/TextField.tsx";
import { BackToServices } from "./BackToServices.tsx";
import { DemoForm } from "./DemoForm.tsx";
import { DemoSplit } from "./DemoSplit.tsx";
import { servicePath } from "./services.ts";

/** The real site's update records form, with labels you can still read once you've typed. */
export function UpdateRecords() {
  return (
    <DemoSplit>
      <BackToServices />
      <h1 className="mt-6 text-title">Update your records</h1>
      <p className="mt-3 text-ink-muted">
        No MID number yet? <Link href={servicePath("be-a-member")}>Register as a member</Link>
      </p>
      <DemoForm submitLabel="Validate your record">
        <Select label="What to change" defaultValue="" autoComplete="off">
          <option value="" disabled>
            Choose one
          </option>
          <option>Mobile number</option>
        </Select>
        <TextField
          label="Pag-IBIG MID No."
          hint="12 digits"
          inputMode="numeric"
          autoComplete="off"
        />
        <TextField label="Last name" autoComplete="off" />
        <TextField label="First name" autoComplete="off" />
        <TextField label="Middle name (optional)" autoComplete="off" />
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
          <Select label="Name extension (optional)" defaultValue="" autoComplete="off">
            <option value="">None</option>
            <option>Jr.</option>
            <option>Sr.</option>
            <option>II</option>
            <option>III</option>
            <option>IV</option>
          </Select>
          <TextField label="Birthdate" type="date" autoComplete="off" />
        </div>
      </DemoForm>
    </DemoSplit>
  );
}
