import { ChevronDown } from "lucide-react";
import { BackToServices } from "./BackToServices.tsx";
import { ContactPanel } from "./ContactPanel.tsx";
import { DemoSplit } from "./DemoSplit.tsx";
import { type Faq, faqs } from "./faqs.ts";

/** The real FAQs page, folded: one row per question, closed until opened. */
export function Faqs() {
  return (
    <DemoSplit aside={<ContactPanel />}>
      <BackToServices />
      <h1 className="mt-6 text-title">Frequently asked questions</h1>
      <div className="mt-6 border-t border-line">
        {faqs.map((faq) => (
          <FaqRow key={faq.question} faq={faq} />
        ))}
      </div>
    </DemoSplit>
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
