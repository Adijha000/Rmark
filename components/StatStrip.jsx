import Reveal from "./Reveal";
import { stats } from "@/lib/site";

export default function StatStrip({ dark }) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden ${dark ? "bg-white/10" : "bg-[var(--color-line)]"}`}>
      {stats.map((s, i) => (
        <Reveal
          key={s.label}
          delay={i * 80}
          className={`${dark ? "bg-[var(--color-ink)] text-white" : "bg-[var(--color-surface)]"} px-5 py-7 md:py-9 text-center`}
        >
          <div className={`text-3xl md:text-4xl font-semibold tracking-tight ${dark ? "text-[var(--color-gold-light)]" : "text-[var(--color-ink)]"}`}>
            {s.value}
          </div>
          <div className={`mt-1.5 text-xs md:text-sm ${dark ? "text-white/60" : "text-[var(--color-muted)]"}`}>{s.label}</div>
        </Reveal>
      ))}
    </div>
  );
}
