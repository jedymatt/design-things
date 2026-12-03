import { Button as BaseButton } from "@base-ui/react/button";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "../lib/cn.ts";
import { Anchor } from "./Anchor.tsx";

type ElementProps =
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>);

type ButtonProps = { variant?: "primary" | "secondary"; fullWidth?: boolean } & ElementProps;

/** The system's only two buttons. Renders a link when given `href`. */
export function Button({ variant = "primary", fullWidth, className, ...element }: ButtonProps) {
  return (
    <ButtonElement
      {...element}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-control px-6 text-body font-medium transition-colors duration-150",
        "not-disabled:active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40",
        variant === "primary" && "bg-action text-on-action not-disabled:hover:bg-action-hover",
        variant === "secondary" &&
          "text-action ring-[1.5px] ring-action ring-inset not-disabled:hover:bg-tint",
        fullWidth && "w-full",
        className,
      )}
    />
  );
}

/**
 * A link when given `href` (Base UI keeps links out of its Button), otherwise Base UI's Button,
 * defaulting to type="button".
 */
function ButtonElement(props: ElementProps) {
  if (props.href !== undefined) return <Anchor {...props} />;
  const { type = "button", ...button } = props;
  return <BaseButton {...button} type={type} />;
}
