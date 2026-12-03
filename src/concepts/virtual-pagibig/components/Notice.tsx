import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../lib/cx.ts";

type Tone = "info" | "success" | "warning" | "danger";

const tones: Record<Tone, { ground: string; icon: LucideIcon; iconColour: string }> = {
  info: { ground: "bg-tint", icon: Info, iconColour: "text-action" },
  success: { ground: "bg-success-tint", icon: CircleCheck, iconColour: "text-success" },
  warning: { ground: "bg-warning-tint", icon: TriangleAlert, iconColour: "text-warning" },
  danger: { ground: "bg-danger-tint", icon: CircleAlert, iconColour: "text-danger" },
};

type NoticeProps = { tone: Tone; title?: string; children: ReactNode };

/** Static information on a tinted ground. No close button. */
export function Notice({ tone, title, children }: NoticeProps) {
  const { ground, icon: Icon, iconColour } = tones[tone];
  return (
    <div className={cx("flex gap-3 rounded-panel p-4 text-ink", ground)}>
      <Icon aria-hidden className={cx("mt-0.5 size-5 shrink-0", iconColour)} strokeWidth={1.75} />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
