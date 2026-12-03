import { Link } from "../components/Link.tsx";
import { TextField } from "../components/TextField.tsx";
import { BackToServices } from "./BackToServices.tsx";
import { DemoForm } from "./DemoForm.tsx";
import { DemoSplit } from "./DemoSplit.tsx";
import { demoPaths } from "./paths.ts";

export function LogIn() {
  return (
    <DemoSplit>
      <BackToServices />
      <h1 className="mt-6 text-title">Log in</h1>
      <DemoForm submitLabel="Log in">
        <TextField label="Email address" type="email" autoComplete="off" />
        <TextField label="Password" type="password" autoComplete="new-password" />
      </DemoForm>
      <ul className="mt-6 space-y-3">
        <li>
          <Link href={demoPaths.notInDemo}>I forgot my password</Link>
        </li>
        <li>
          <Link href={demoPaths.notInDemo}>First time logging in</Link>
        </li>
        <li>
          <Link href={demoPaths.notInDemo}>Unlock my account</Link>
        </li>
      </ul>
      <p className="mt-8 border-t border-line pt-6">
        No account yet? <Link href={demoPaths.createAccount}>Create account</Link>
      </p>
    </DemoSplit>
  );
}
