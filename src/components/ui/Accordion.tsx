"use client";

import { useState } from "react";

export type FaqItem = {
  q: string;
  a: string;
};

type AccordionProps = {
  faqs: FaqItem[];
};

export function Accordion({ faqs }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink-line rounded-3xl border border-ink-line bg-ink-card/60">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center gap-4 px-6 py-5 text-left transition hover:bg-ink-card"
              aria-expanded={isOpen}
            >
              <span className="font-display text-sm font-bold text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-display text-base font-semibold text-cream">
                {faq.q}
              </span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-line text-mist transition-transform duration-300 ${
                  isOpen ? "rotate-45 border-gold text-gold" : ""
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 pl-[3.25rem] text-[15px] leading-relaxed text-mist">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}