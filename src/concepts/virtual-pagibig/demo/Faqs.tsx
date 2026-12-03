import { ChevronDown } from "lucide-react";
import { type Faq, faqs } from "./faqs.ts";

/**
 * The real FAQs page, folded: a navy title band like the original's, then one row per question,
 * closed until opened. An information page, so not the guest split with its photo.
 */
export function Faqs() {
  return (
    <>
      <div data-tone="inverse" className="bg-action text-on-action">
        <div className="wrap py-8 sm:py-10">
          <h1 className="text-title">Frequently asked questions</h1>
        </div>
      </div>
      <div className="wrap py-8 sm:py-12">
        <div className="max-w-[45rem] border-t border-line">
          {faqs.map((faq) => (
            <FaqRow key={faq.question} faq={faq} />
          ))}
        </div>
      </div>
    </>
  );
}

function FaqRow({ faq }: { faq: Faq }) {
  const List = faq.list?.ordered ? "ol" : "ul";
  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
        {faq.question}
        <ChevronDown
          aria-hidden
          className="mt-0.5 size-5 shrink-0 transition-transform group-open:rotate-180"
          strokeWidth={2}
        />
      </summary>
      <div className="grid gap-3 pb-4 text-ink-muted">
        <p>{faq.answer}</p>
        {faq.list && (
          <List className={faq.list.ordered ? "list-decimal pl-6" : "list-disc pl-6"}>
            {faq.list.items.map((item) => (
              <li key={item} className="mt-1">
                {item}
              </li>
            ))}
          </List>
        )}
        {faq.note && <p>{faq.note}</p>}
      </div>
    </details>
  );
}
