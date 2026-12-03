import { ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Anchor } from "./Anchor.tsx";

/** A flat list of tasks: one tap goes straight to the task. */
export function TaskList({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <ul aria-label={label} className="border-t border-line">
      {children}
    </ul>
  );
}

type TaskRowProps = {
  href: string;
  icon?: LucideIcon;
  title: string;
  description?: string;
};

export function TaskRow({ href, icon: Icon, title, description }: TaskRowProps) {
  return (
    <li className="border-b border-line">
      <Anchor
        href={href}
        className="flex min-h-14 items-center gap-3 px-3 py-3 transition-colors duration-150 hover:bg-surface"
      >
        {Icon && (
          <span className="grid size-9 shrink-0 place-items-center rounded-control bg-tint text-action">
            <Icon aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
        )}
        <span className="min-w-0 flex-1 break-words">
          <span className="block text-body font-medium">{title}</span>
          {description && (
            <span className="block text-label font-normal text-ink-muted">{description}</span>
          )}
        </span>
        <ChevronRight aria-hidden className="size-5 shrink-0 text-ink-muted" strokeWidth={1.75} />
      </Anchor>
    </li>
  );
}
