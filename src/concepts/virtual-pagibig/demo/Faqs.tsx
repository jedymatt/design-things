import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../components/Accordion.tsx";
import { Link } from "../components/Link.tsx";
import { type FaqBlock, type FaqListItem, faqs } from "./faqs.ts";

/**
 * The real FAQs page: a navy title band like the original's, then one row per question, closed
 * until opened. An information page, so not the guest split with its photo.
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
        <Accordion multiple className="max-w-[45rem]">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question}>
              <AccordionTrigger headingLevel={2}>{faq.question}</AccordionTrigger>
              <AccordionPanel className="grid gap-3">
                {faq.answer.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}

function Block({ block }: { block: FaqBlock }) {
  if ("paragraph" in block) return <p>{withLinks(block.paragraph)}</p>;
  if (block.list === "bullets") {
    return (
      <ul className="grid list-disc gap-1 pl-6">
        {block.items.map((item) => (
          <ListItem key={textOf(item)} item={item} />
        ))}
      </ul>
    );
  }
  return (
    <ol aria-label="Steps" className="grid list-decimal gap-2 pl-6">
      {block.items.map((item) => (
        <ListItem key={textOf(item)} item={item} />
      ))}
    </ol>
  );
}

function ListItem({ item }: { item: FaqListItem }) {
  if (typeof item === "string") return <li>{withLinks(item)}</li>;
  return (
    <li>
      {item.text}
      <ul className="mt-1 grid list-disc gap-1 pl-6">
        {item.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </li>
  );
}

const textOf = (item: FaqListItem) => (typeof item === "string" ? item : item.text);

// A web address in the original's words ("www.pagibigfund.gov.ph"), up to the space or the
// comma or full stop after it.
const WEB_ADDRESS = /(www\.[\w.-]+\.[a-z]{2,}(?:\/[\w/-]*)?)/;

/** The original's words, with each web address it mentions made a link to that address. */
function withLinks(text: string) {
  return text.split(WEB_ADDRESS).map((part, index) =>
    index % 2 === 1 ? (
      <Link key={index} href={`https://${part}`}>
        {part}
      </Link>
    ) : (
      part
    ),
  );
}
