import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../lib/cn.ts";

type Tone = "info" | "success" | "warning" | "danger";

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert };

type NoticeProps = {
  tone: Tone;
  title?: string;
  children: ReactNode;
  /** For a notice that takes focus, such as an alert after a submit. */
  ref?: Ref<HTMLDivElement>;
} & Omit<HTMLAttributes<HTMLDivElement>, "title" | "children">;

/** Information on a tinted ground. No close button. Extra props go to the outer element. */
export function Notice({ tone, title, children, className, ...rest }: NoticeProps) {
  const Icon = icons[tone];
  return (
    <div
      {...rest}
      className={cn(
        "flex gap-3 rounded-panel p-4 text-ink",
        tone === "info" && "bg-tint",
        tone === "success" && "bg-success-tint",
        tone === "warning" && "bg-warning-tint",
        tone === "danger" && "bg-danger-tint",
        className,
      )}
    >
      <Icon
        aria-hidden
        strokeWidth={1.75}
        className={cn(
          "mt-0.5 size-5 shrink-0",
          tone === "info" && "text-action",
          tone === "success" && "text-success",
          tone === "warning" && "text-warning",
          tone === "danger" && "text-danger",
        )}
      />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
