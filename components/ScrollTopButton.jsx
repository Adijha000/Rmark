"use client";
import { ArrowUp } from "lucide-react";

export default function ScrollTopButton() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="w-9 h-9 rounded-full border border-[var(--color-line)] grid place-items-center text-[var(--color-muted)] hover:text-[#161200] hover:bg-[var(--color-gold)] hover:border-[var(--color-gold)] transition shrink-0"
    >
      <ArrowUp size={15} />
    </button>
  );
}
