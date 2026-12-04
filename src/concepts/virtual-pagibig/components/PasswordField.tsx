import { useState } from "react";
import { TextField, type TextFieldProps } from "./TextField.tsx";

/**
 * A password input with a Show / Hide button inside its right edge. Showing the password
 * lets members check what they typed on a phone keyboard. Autofill stays off, as everywhere
 * in the demo.
 */
export function PasswordField(props: Omit<TextFieldProps, "type">) {
  const [shown, setShown] = useState(false);
  return (
    <TextField
      autoComplete="new-password"
      {...props}
      type={shown ? "text" : "password"}
      trailing={
        <button
          type="button"
          aria-label={`${shown ? "Hide" : "Show"} ${props.label.toLowerCase()}`}
          onClick={() => setShown((s) => !s)}
          className="h-9 cursor-pointer rounded-control px-3 text-label font-medium text-action hover:underline"
        >
          {shown ? "Hide" : "Show"}
        </button>
      }
    />
  );
}
