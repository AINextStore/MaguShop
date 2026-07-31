"use client";

import { cn } from "@/lib/utils/cn";
import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div
      className={cn(
        "card-premium divide-y divide-brand-100/80 rounded-2xl",
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={`${index}-${item.question}`}>
            <button
              type="button"
              id={buttonId}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-brand-50/50"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="font-display font-semibold text-brand-900">
                {item.question}
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 transition-transform",
                  isOpen && "rotate-180 bg-brand-100",
                )}
                aria-hidden
              >
                ▾
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-5 leading-relaxed text-brand-600"
            >
              {item.answer?.trim()
                ? item.answer
                : "Odgovor trenutno ni na voljo. Pišite nam na info@magushop.si."}
            </div>
          </div>
        );
      })}
    </div>
  );
}
