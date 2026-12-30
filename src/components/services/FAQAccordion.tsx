"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/data/services";

/** Accessible disclosure list: native buttons with aria-expanded / aria-controls (Enter & Space work). */
export function FAQAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ul className="divide-y divide-line">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li key={faq.question}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-ink hover:text-deep"
              >
                {faq.question}
                {isOpen ? (
                  <Minus size={16} className="shrink-0 text-aqua-700" aria-hidden="true" />
                ) : (
                  <Plus size={16} className="shrink-0 text-muted" aria-hidden="true" />
                )}
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
              <p className="pb-4 text-sm leading-relaxed text-muted">{faq.answer}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
