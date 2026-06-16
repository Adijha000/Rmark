import { Quote, Star } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {testimonials.map(([name, role, text], i) => (
        <Reveal key={name} delay={i * 90} variant="up" className="card card-glow p-7 flex flex-col">
          <Quote size={28} className="text-[var(--color-gold)]" />
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-soft)] flex-1">{text}</p>
          <div className="flex gap-0.5 mt-5 text-[var(--color-gold)]">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} size={14} fill="currentColor" />
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-line)]">
            <p className="text-sm font-semibold text-[var(--color-ink)]">{name}</p>
            <p className="text-xs text-[var(--color-muted)]">{role}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
