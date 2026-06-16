import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { stats } from "@/lib/site";

// cols: 4 (full width row) or 2 (narrow column, renders 2x2)
export default function StatStrip({ cols = 4 }) {
  const gridCls = cols === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-4";
  return (
    <div className={`grid ${gridCls} gap-3 sm:gap-4`}>
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 90} variant="scale" className="card card-glow p-5 sm:p-6 text-center min-w-0">
          <div className="gold-text font-display font-bold leading-none tabular-nums whitespace-nowrap tracking-tight text-[clamp(1.9rem,6vw,3rem)]">
            <CountUp value={s.value} />
          </div>
          <div className="mt-2.5 text-xs sm:text-sm text-[var(--color-muted)]">{s.label}</div>
        </Reveal>
      ))}
    </div>
  );
}
