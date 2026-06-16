import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { stats } from "@/lib/site";

export default function StatStrip() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 90} variant="scale" className="card card-glow p-6 md:p-7 text-center">
          <div className="text-4xl md:text-5xl font-bold tracking-tight gold-text font-display">
            <CountUp value={s.value} />
          </div>
          <div className="mt-2 text-xs md:text-sm text-[var(--color-muted)]">{s.label}</div>
        </Reveal>
      ))}
    </div>
  );
}
