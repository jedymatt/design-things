/** What a new password needs, in the order the checklist shows it. */
export const passwordRules: {
  id: "length" | "upper" | "lower" | "number";
  label: string;
  met: (value: string) => boolean;
}[] = [
  { id: "length", label: "8 or more characters", met: (value) => value.length >= 8 },
  { id: "upper", label: "A capital letter", met: (value) => /[A-Z]/.test(value) },
  { id: "lower", label: "A small letter", met: (value) => /[a-z]/.test(value) },
  { id: "number", label: "A number", met: (value) => /\d/.test(value) },
];
