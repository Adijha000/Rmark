import Reveal from "./Reveal";

// steps: array of [title, description]
export default function ProcessSteps({ steps }) {
  return (
    <div className="relative">
      <div className="hidden md:block absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-[var(--color-gold-deep)]/40 to-transparent" />
      <div className={`grid gap-10 md:grid-cols-2 ${steps.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
        {steps.map(([title, desc], i) => (
          <Reveal key={title} delay={i * 110} className="relative">
            <div className="relative z-10 w-16 h-16 rounded-2xl grid place-items-center font-display text-base font-bold text-[#161200]"
                 style={{ background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold-deep))", boxShadow: "0 0 30px -8px rgba(212,175,55,0.6)" }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <h4 className="mt-5 text-base font-semibold text-[var(--color-ink)]">{title}</h4>
            <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
