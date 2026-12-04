import { Link } from "../components/Link.tsx";
import { TextField } from "../components/TextField.tsx";
import { DemoForm } from "./DemoForm.tsx";
import { demoPaths } from "./paths.ts";

/** Log in, centred in the auth layout: the form, then its help in one quiet line. */
export function LogIn() {
  return (
    <div className="mx-auto max-w-[26rem]">
      <h1 className="text-center text-title">Log in</h1>
      <DemoForm submitLabel="Log in" notice="line">
        <TextField label="Email address" type="email" autoComplete="off" />
        <TextField
          label="Password"
          labelAction={<Link href={demoPaths.notInDemo}>Forgot password?</Link>}
          type="password"
          autoComplete="new-password"
        />
      </DemoForm>
      <p className="mt-6 text-label font-normal text-ink-muted">
        Trouble logging in? <Link href={demoPaths.notInDemo}>First time logging in</Link>
        {" · "}
        <Link href={demoPaths.notInDemo}>Unlock my account</Link>
      </p>
      <p className="mt-6 border-t border-line pt-6 text-center">
        No account yet? <Link href={demoPaths.createAccount}>Create account</Link>
      </p>
    </div>
  );
}
