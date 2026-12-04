import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/cn.ts";

type WithClassName<Props> = Omit<Props, "className"> & { className?: string };

/**
 * Base UI's Accordion in the concept's style. Closed panels stay in the page
 * (`hiddenUntilFound`), so the browser's find in page can open them.
 */
export function Accordion({
  className,
  hiddenUntilFound = true,
  ...root
}: WithClassName<BaseAccordion.Root.Props>) {
  return (
    <BaseAccordion.Root
      {...root}
      hiddenUntilFound={hiddenUntilFound}
      className={cn("border-t border-line", className)}
    />
  );
}

export function AccordionItem({ className, ...item }: WithClassName<BaseAccordion.Item.Props>) {
  return <BaseAccordion.Item {...item} className={cn("border-b border-line", className)} />;
}

type AccordionTriggerProps = WithClassName<BaseAccordion.Trigger.Props> & {
  /** Base UI's header is an h3; pass the level that fits the page's outline. */
  headingLevel?: 2 | 3 | 4;
};

/**
 * The row's question: Base UI's header and trigger, with a chevron that turns as it opens. The
 * header sticks to the top while its open answer scrolls past, and leaves with its row. While
 * stuck, a line under it marks where the answer slides beneath (browsers without scroll-state
 * queries show no line).
 */
export function AccordionTrigger({
  headingLevel = 3,
  className,
  children,
  ...trigger
}: AccordionTriggerProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <BaseAccordion.Header
      render={<Heading />}
      className="sticky top-0 z-10 bg-ground [container-type:scroll-state]"
    >
      <BaseAccordion.Trigger
        {...trigger}
        className={cn(
          "group flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left font-medium transition-colors duration-150 hover:text-action",
          "[@container_scroll-state(stuck:top)]:shadow-[0_1px_0_var(--line)]",
          className,
        )}
      >
        {children}
        <ChevronDown
          aria-hidden
          className="mt-0.5 size-5 shrink-0 transition-transform duration-200 ease-out group-data-panel-open:rotate-180"
          strokeWidth={2}
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

/** The answer. Slides open and closed with Base UI's measured height; reduced motion stops it. */
export function AccordionPanel({
  className,
  children,
  ...panel
}: WithClassName<BaseAccordion.Panel.Props>) {
  return (
    <BaseAccordion.Panel
      {...panel}
      className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
    >
      <div className={cn("pb-4 text-ink-muted", className)}>{children}</div>
    </BaseAccordion.Panel>
  );
}
