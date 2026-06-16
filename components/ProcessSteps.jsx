import Reveal from "./Reveal";

// steps: array of [title, description]
export default function ProcessSteps({ steps }) {
  return (
    <div className="relative">
      <div className="hidden md:block absolute left-0 right-0 top-7 h-px bg-[var(--color-line)]" />
      <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-5">
        {steps.map(([title, desc], i) => (
          <Reveal key={title} delay={i * 90} className="relative">
            <div className="relative z-10 w-14 h-14 rounded-full bg-[var(--color-ink)] text-white grid place-items-center font-mono text-sm font-semibold">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h4 className="mt-4 text-base font-semibold">{title}</h4>
            <p className="mt-1.5 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
