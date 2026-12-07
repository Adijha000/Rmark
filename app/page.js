import Image from "next/image";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import GlowOrbs from "@/components/GlowOrbs";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import StatStrip from "@/components/StatStrip";
import Testimonials from "@/components/Testimonials";
import TrustBar from "@/components/TrustBar";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import IndiaPresenceMap from "@/components/IndiaPresenceMap";
import QuickEnquiry from "@/components/QuickEnquiry";
import { services, whyChooseUs, howItWorks, team } from "@/lib/site";
import { images } from "@/lib/images";

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative pt-32 md:pt-44 pb-20 md:pb-28 overflow-hidden">
        <GlowOrbs />
        <div className="container-x grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <span className="pill"><ShieldCheck size={14} /> 12+ years · 8,500+ trademarks filed</span>
            </Reveal>
            <Reveal delay={90} variant="up">
              <h1 className="display mt-6">
                Protecting your brand,<br />securing your <span className="serif-accent">future.</span>
              </h1>
            </Reveal>
            <Reveal delay={170} variant="up">
              <p className="lead mt-7 max-w-xl">
                TrademarkIndia is India's trusted intellectual property partner. From trademarks and patents to copyrights, designs and ISO certification, we turn your ideas into protected, ownable assets.
              </p>
            </Reveal>
            <Reveal delay={250} variant="up" className="flex flex-wrap gap-3 mt-9">
              <Magnetic>
                <CTAButton href="/contact" variant="gold" icon="ArrowRight">Free Consultation</CTAButton>
              </Magnetic>
              <CTAButton href="/services" variant="outline">Explore Services</CTAButton>
            </Reveal>
            <Reveal delay={330} variant="up" className="flex flex-wrap gap-x-6 gap-y-2 mt-9 text-sm text-[var(--color-body)]">
              {["No hidden fees", "Government recognised process", "Complete support"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-[var(--color-gold)]" /> {t}
                </span>
              ))}
            </Reveal>
            <Reveal delay={400} variant="up" className="mt-9 max-w-xl">
              <QuickEnquiry />
            </Reveal>
          </div>

          {/* Brand monogram in animated gold rings */}
          <Reveal delay={220} variant="scale" className="lg:col-span-5 relative mx-auto">
            <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] grid place-items-center">
              {/* glow */}
              <div className="absolute inset-10 rounded-full" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.4), transparent 70%)", filter: "blur(40px)" }} />
              {/* rotating dashed ring */}
              <svg className="absolute inset-0 w-full h-full spin-slow" viewBox="0 0 100 100" fill="none" aria-hidden>
                <circle cx="50" cy="50" r="48" stroke="url(#hg)" strokeWidth="0.5" strokeDasharray="3 4" />
                <defs>
                  <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f0d27a" />
                    <stop offset="100%" stopColor="#b8902e" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-6 rounded-full border border-[rgba(212,175,55,0.18)] spin-rev" />
              {/* inner disc: real client-work photography, not a stock illustration */}
              <div className="relative w-[62%] h-[62%] rounded-full overflow-hidden glass">
                <Image
                  src={images.officeMeeting.src}
                  alt={images.officeMeeting.alt}
                  fill
                  sizes="(min-width: 768px) 248px, 198px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0" style={{ background: "radial-gradient(circle, transparent 55%, rgba(8,8,10,0.55) 100%)" }} />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full grid place-items-center bg-[var(--color-bg)] border border-[rgba(212,175,55,0.4)]">
                  <LogoMark className="w-5 h-5" />
                </div>
              </div>
              {/* orbiting service tags */}
              <span className="absolute top-2 left-1/2 -translate-x-1/2 pill !py-1.5 !px-3 text-[11px] float-slow">Trademark</span>
              <span className="absolute bottom-6 -left-2 pill !py-1.5 !px-3 text-[11px] float-slow" style={{ animationDelay: "2s" }}>Patent</span>
              <span className="absolute bottom-10 -right-3 pill !py-1.5 !px-3 text-[11px] float-slow" style={{ animationDelay: "4s" }}>Copyright</span>
              {/* floating badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass !rounded-full px-5 py-2.5 shadow-xl flex items-center gap-2 whitespace-nowrap">
                <span className="gold-text text-lg font-bold font-display">98%</span>
                <span className="text-xs text-[var(--color-body)]">success rate</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- TRUST BAR ---------------- */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-bg-2)]">
        <div className="container-x py-6">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-[var(--color-muted)] mb-4">Trusted by businesses of every size</p>
          <TrustBar />
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="section relative overflow-hidden">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="What we do"
            title="Complete intellectual property"
            accent="protection."
            sub="Six focused services, one expert team. Whatever you have built, we help you own it and defend it."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-14">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHY US ---------------- */}
      <section className="section bg-[var(--color-bg-2)] relative overflow-hidden">
        <GlowOrbs />
        <div className="container-x grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why TrademarkIndia"
              title="A decade of doing one thing"
              accent="exceptionally well."
              sub="We are not a do everything portal. Intellectual property is our entire focus, and that specialisation is exactly why thousands of brands trust us."
            />
            <div className="mt-10">
              <StatStrip cols={2} />
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {whyChooseUs.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 80} variant="up" className="card card-glow p-6">
                <span className="chip w-11 h-11"><Icon name={icon} size={20} /></span>
                <h3 className="mt-5 text-base font-semibold text-[var(--color-ink)]">{title}</h3>
                <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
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
            sub="No legalese, no runaround. Here is exactly how we take you from idea to registered right."
          />
          <div className="mt-16">
            <ProcessSteps steps={howItWorks} />
          </div>
        </div>
      </section>

      {/* ---------------- TEAM ---------------- */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Who you'll work with"
            title="A focused team, not a"
            accent="call centre."
            sub="Every matter is handled by a specialist who knows IP, not a generalist reading from a script."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map(([role, bio, initials], i) => (
              <Reveal key={role} delay={i * 90} variant="up" className="card card-hover p-6 text-center">
                <span
                  className="mx-auto w-16 h-16 rounded-full grid place-items-center font-display font-bold text-xl text-[#161200]"
                  style={{ background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold-deep))", boxShadow: "0 0 24px -8px rgba(212,175,55,0.6)" }}
                >
                  {initials}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-[var(--color-ink)]">{role}</h3>
                <p className="mt-2 text-xs text-[var(--color-body)] leading-relaxed">{bio}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <CTAButton href="/team" variant="ghost" icon="ArrowRight">Meet the full team</CTAButton>
          </Reveal>
        </div>
      </section>

      {/* ---------------- PRESENCE ACROSS INDIA ---------------- */}
      <section className="section bg-[var(--color-bg-2)] relative overflow-hidden">
        <Image
          src={images.mumbaiSkyline.src}
          alt={images.mumbaiSkyline.alt}
          fill
          sizes="100vw"
          className="object-cover opacity-[0.08]"
          aria-hidden
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, var(--color-bg-2), rgba(12,12,15,0.85) 40%, var(--color-bg-2))" }} />
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Our presence"
            title="Wherever your brand"
            accent="does business, we're there."
            sub="Headquartered in Maharashtra with active client support across Mumbai, Pune, Nagpur, Delhi and Chennai."
          />
          <div className="mt-14">
            <IndiaPresenceMap />
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section bg-[var(--color-bg-2)] relative overflow-hidden">
        <GlowOrbs />
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Client stories"
            title="Brands we have helped"
            accent="protect & grow."
          />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
