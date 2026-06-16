import CTAButton from "./CTAButton";
import Reveal from "./Reveal";
import { company } from "@/lib/site";

export default function CTASection({
  title = "Ready to protect your brand?",
  accent = "Let's get started.",
  sub = "Book a free consultation and we'll tell you exactly what protection you need — no jargon, no obligation.",
}) {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl bg-[var(--color-ink)] px-7 md:px-16 py-14 md:py-20 text-center">
          <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full border border-white/10 spin-slow" />
          <div className="absolute -bottom-24 -right-10 w-80 h-80 rounded-full border border-white/10" />
          <h2 className="relative text-3xl md:text-5xl text-white leading-tight">
            {title} <span className="serif-accent">{accent}</span>
          </h2>
          <p className="relative mt-5 text-white/70 max-w-xl mx-auto lead">{sub}</p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <CTAButton href="/contact" variant="gold" icon="ArrowRight">Free Consultation</CTAButton>
            <CTAButton href={`tel:${company.phoneRaw}`} variant="outline" icon="Phone" className="!border-white/30 !text-white hover:!bg-white hover:!text-[var(--color-ink)]">
              {company.phone}
            </CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
