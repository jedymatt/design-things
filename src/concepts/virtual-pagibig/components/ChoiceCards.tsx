import { Fieldset } from "@base-ui/react/fieldset";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useId } from "react";

type Option<T extends string> = { value: T; title: string; description: string };

type ChoiceCardsProps<T extends string> = {
  /** Names the group for screen readers; the page's title says it on screen. */
  legend: string;
  options: Option<T>[];
  value: T;
  onValueChange: (value: T) => void;
};

/**
 * One choice from a few, each a whole-card radio with a title and a line under it. Base UI's
 * Fieldset renders as the RadioGroup, so the legend names the group; arrow keys move the choice.
 */
export function ChoiceCards<T extends string>({
  legend,
  options,
  value,
  onValueChange,
}: ChoiceCardsProps<T>) {
  const id = useId();
  return (
    <Fieldset.Root
      render={<RadioGroup value={value} onValueChange={(next) => onValueChange(next as T)} />}
      className="grid gap-3"
    >
      <Fieldset.Legend className="sr-only">{legend}</Fieldset.Legend>
      {options.map((option, index) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          aria-labelledby={`${id}-${index}-title`}
          aria-describedby={`${id}-${index}-description`}
          className="group grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-panel border border-line-strong bg-ground p-4 text-left transition-colors duration-150 hover:border-action data-checked:border-action data-checked:bg-tint data-checked:ring-1 data-checked:ring-action"
        >
          <span
            aria-hidden
            className="mt-0.5 grid size-5 place-items-center rounded-full border-2 border-line-strong group-data-checked:border-action"
          >
            <Radio.Indicator className="size-2.5 rounded-full bg-action" />
          </span>
          <span className="grid gap-1">
            <span id={`${id}-${index}-title`} className="font-semibold text-ink">
              {option.title}
            </span>
            <span
              id={`${id}-${index}-description`}
              className="text-label font-normal text-ink-muted"
            >
              {option.description}
            </span>
          </span>
        </Radio.Root>
      ))}
    </Fieldset.Root>
  );
}
