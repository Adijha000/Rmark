"use client";
import { useState } from "react";
import { Plus } from "lucide-react";

// faqs: array of [question, answer]
export default function FAQAccordion({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col gap-3">
      {faqs.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div
            key={q}
            className={`card transition-all duration-300 ${isOpen ? "border-[rgba(212,175,55,0.4)]" : ""}`}
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="w-full flex items-start justify-between gap-4 px-5 md:px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base md:text-lg font-medium text-[var(--color-ink)]">{q}</span>
              <span className={`shrink-0 mt-0.5 w-7 h-7 rounded-full grid place-items-center transition-all duration-300 ${isOpen ? "bg-[var(--color-gold)] text-[#161200] rotate-45" : "bg-white/[0.05] text-[var(--color-gold-light)]"}`}>
                <Plus size={16} />
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="text-[var(--color-body)] leading-relaxed px-5 md:px-6 pb-5 pr-10">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
