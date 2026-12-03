import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cx } from "../lib/cx.ts";

type Variant = "primary" | "secondary";

type ButtonProps = { variant?: Variant; fullWidth?: boolean } & (
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
);

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-control px-6 text-body font-medium transition-colors duration-150";

const look: Record<Variant, string> = {
  primary: "bg-action text-on-action",
  secondary: "text-action ring-[1.5px] ring-action ring-inset",
};

// A link has no disabled state, so its hover always applies; a button's only while enabled.
const linkHover: Record<Variant, string> = {
  primary: "hover:bg-action-hover",
  secondary: "hover:bg-tint",
};
const buttonHover: Record<Variant, string> = {
  primary: "enabled:hover:bg-action-hover",
  secondary: "enabled:hover:bg-tint",
};

/** The system's only two buttons. Renders a link when given `href`. */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant = "primary", fullWidth, className, ...anchor } = props;
    return (
      <a
        {...anchor}
        className={cx(base, look[variant], linkHover[variant], fullWidth && "w-full", className)}
      />
    );
  }

  const { variant = "primary", fullWidth, className, type = "button", ...button } = props;
  return (
    <button
      {...button}
      type={type}
      className={cx(
        base,
        look[variant],
        buttonHover[variant],
        "disabled:cursor-not-allowed disabled:opacity-40",
        fullWidth && "w-full",
        className,
      )}
    />
  );
}
