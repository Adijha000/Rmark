"use client";
import { useState } from "react";
import { Plus } from "lucide-react";

// faqs: array of [question, answer]
export default function FAQAccordion({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
      {faqs.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="w-full flex items-start justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base md:text-lg font-medium text-[var(--color-ink)]">{q}</span>
              <Plus
                size={20}
                className={`shrink-0 mt-0.5 text-[var(--color-gold-deep)] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
              />
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="text-[var(--color-body)] leading-relaxed pr-8">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
