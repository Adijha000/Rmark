import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import StatStrip from "@/components/StatStrip";
import Testimonials from "@/components/Testimonials";
import TrustBar from "@/components/TrustBar";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import { services, whyChooseUs, howItWorks, company } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative pt-28 md:pt-40 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-[var(--color-gold-tint)] blur-3xl opacity-50 -z-10" />
        <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div>
            <Reveal>
              <span className="pill"><ShieldCheck size={14} /> 12+ years · 8,500+ trademarks filed</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display mt-5">
                Protecting your brand,<br />securing your <span className="serif-accent">future.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="lead mt-6 max-w-xl">
                RMark is India's trusted intellectual property partner. From trademarks and patents to copyrights, designs and ISO certification — we turn your ideas into protected, ownable assets.
              </p>
            </Reveal>
            <Reveal delay={240} className="flex flex-wrap gap-3 mt-8">
              <CTAButton href="/contact" variant="gold" icon="ArrowRight">Free Consultation</CTAButton>
              <CTAButton href="/services" variant="outline">Explore Services</CTAButton>
            </Reveal>
            <Reveal delay={320} className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-[var(--color-body)]">
              {["No hidden fees", "Government-recognised process", "End-to-end support"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-[var(--color-gold)]" /> {t}
                </span>
              ))}
            </Reveal>
          </div>

          {/* Founder in ring motif */}
          <Reveal delay={200} className="relative mx-auto">
            <div className="ring-motif relative w-[300px] h-[300px] md:w-[380px] md:h-[380px]">
              <div className="absolute inset-0 rounded-full border-2 border-[var(--color-gold-light)] spin-slow" />
              <div className="absolute inset-3 rounded-full overflow-hidden bg-[var(--color-sand)]">
                <Image src="/assets/founder.jpg" alt="RMark founder" fill className="object-cover object-top" />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 card !rounded-full px-5 py-2.5 shadow-lg flex items-center gap-2 whitespace-nowrap">
                <span className="text-[var(--color-gold)] text-lg font-serif italic">98%</span>
                <span className="text-xs text-[var(--color-muted)]">success rate</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- TRUST BAR ---------------- */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-surface)]">
        <div className="container-x py-5">
          <p className="text-center text-xs uppercase tracking-widest text-[var(--color-muted)] mb-3">Trusted by businesses of every size</p>
          <TrustBar />
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="What we do"
            title="Complete intellectual property"
            accent="protection."
            sub="Six focused services, one expert team. Whatever you've built, we'll help you own it and defend it."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHY US (split) ---------------- */}
      <section className="section bg-[var(--color-sand)]">
        <div className="container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why RMark"
              title="A decade of doing one thing"
              accent="exceptionally well."
              sub="We're not a do-everything portal. Intellectual property is our entire focus — and that specialisation is exactly why thousands of brands trust us."
            />
            <div className="mt-8">
              <StatStrip />
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {whyChooseUs.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 70} className="card p-6">
                <Icon name={icon} size={22} className="text-[var(--color-gold-deep)]" />
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="How it works"
            title="Protection in four"
            accent="simple steps."
            sub="No legalese, no runaround. Here's exactly how we take you from idea to registered right."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="w-14 h-14 rounded-full bg-[var(--color-ink)] text-white grid place-items-center font-mono text-sm font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h4 className="mt-4 text-base font-semibold">{title}</h4>
                <p className="mt-1.5 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section bg-[var(--color-sand)]">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Client stories"
            title="Brands we've helped"
            accent="protect & grow."
          />
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
