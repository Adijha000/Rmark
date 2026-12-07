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
import IndiaGlobe from "@/components/IndiaGlobe";
import QuickEnquiry from "@/components/QuickEnquiry";
import { services, whyChooseUs, howItWorks, team } from "@/lib/site";
import { images } from "@/lib/images";

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      {/* Full-bleed photographic backdrop with the Lady Justice statue overlapping
          on the left, headline/CTA block anchored right — matches the reference
          composition the client supplied. */}
      <section className="relative pt-36 md:pt-44 pb-16 md:pb-24 overflow-hidden min-h-[640px] md:min-h-[780px] flex items-center">
        {/* background photo, darkened and blurred for text legibility */}
        <div className="absolute inset-0">
          <Image
            src={images.officeMeeting.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center scale-105"
            style={{ filter: "blur(2px) saturate(0.7)" }}
            priority
            aria-hidden
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(8,8,10,0.97) 0%, rgba(8,8,10,0.93) 28%, rgba(8,8,10,0.74) 48%, rgba(8,8,10,0.55) 64%, rgba(8,8,10,0.82) 100%)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, var(--color-bg) 0%, transparent 18%, transparent 82%, var(--color-bg) 100%)" }} />
        </div>
        <GlowOrbs />

        <div className="container-x relative grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Lady Justice — dramatic statue photography, anchors the brand's legal credibility */}
          <Reveal delay={120} variant="scale" className="order-2 lg:order-1 lg:col-span-5 relative mx-auto w-full max-w-[420px]">
            <div className="relative aspect-[560/900] w-full">
              {/* ambient gold glow behind the statue */}
              <div className="absolute -inset-10 rounded-[3rem]" style={{ background: "radial-gradient(55% 65% at 50% 40%, rgba(212,175,55,0.3), transparent 72%)", filter: "blur(36px)" }} />
              <Image
                src="/images/lady-justice-statue.png"
                alt="Statue of Lady Justice holding the scales of justice, representing TrademarkIndia's legal protection"
                fill
                sizes="(min-width: 1024px) 420px, 78vw"
                className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]"
                priority
              />
              {/* orbiting service tags */}
              <span className="absolute top-10 -left-2 pill !py-1.5 !px-3 text-[11px] float-slow bg-[var(--color-bg)]">Trademark</span>
              <span className="absolute top-1/3 -right-3 pill !py-1.5 !px-3 text-[11px] float-slow bg-[var(--color-bg)]" style={{ animationDelay: "2s" }}>Patent</span>
              <span className="absolute bottom-24 -left-3 pill !py-1.5 !px-3 text-[11px] float-slow bg-[var(--color-bg)]" style={{ animationDelay: "4s" }}>Copyright</span>

              {/* floating success-rate badge */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 glass !rounded-full px-5 py-2.5 shadow-xl flex items-center gap-2 whitespace-nowrap">
                <span className="gold-text text-lg font-bold font-display">98%</span>
                <span className="text-xs text-[var(--color-body)]">success rate</span>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-7">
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
        </div>
      </section>

      {/* ---------------- QUICK LINKS STRIP ---------------- */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-bg-2)]">
        <div className="container-x py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-x divide-[var(--color-line)]">
            {[
              { icon: "Scale", title: "Our Services", desc: "IP solutions for every brand.", href: "/services" },
              { icon: "Building2", title: "About Us", desc: "Learn about our firm and values.", href: "/about" },
              { icon: "TrendingUp", title: "Success Stories", desc: "8,500+ trademarks filed to date.", href: "/about" },
              { icon: "Mail", title: "Contact Us", desc: "Talk to our IP team today.", href: "/contact" },
            ].map(({ icon, title, desc, href }, i) => (
              <Reveal key={title} delay={i * 80} variant="up">
                <CTAButton href={href} variant="ghost" className="!flex-col !items-start !gap-0 !p-0 !whitespace-normal !overflow-visible h-auto w-full text-left">
                  <span className="chip w-11 h-11 mb-4"><Icon name={icon} size={20} /></span>
                  <h3 className="text-[var(--color-ink)] font-semibold text-base border-b border-[var(--color-gold-deep)] pb-2 mb-2 inline-block whitespace-normal">{title}</h3>
                  <p className="text-sm text-[var(--color-body)] leading-snug whitespace-normal">{desc}</p>
                </CTAButton>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TRUST BAR ---------------- */}
      <section className="bg-[var(--color-bg-2)]">
        <div className="container-x pb-6">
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
        {/* decorative backdrop: India rendered as its landmark monuments, in the site's gold palette */}
        <div className="absolute inset-x-0 top-0 h-[560px] flex justify-center pointer-events-none select-none">
          <Image
            src="/images/india-monument-gold.png"
            alt=""
            width={900}
            height={820}
            className="object-contain opacity-[0.16] w-[min(900px,92vw)] h-auto -mt-6"
            aria-hidden
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, var(--color-bg-2) 0%, transparent 28%, transparent 55%, var(--color-bg-2) 92%)" }} />
        <div className="container-x relative">
          <SectionHeading
            center
            eyebrow="Our presence"
            title="Wherever your brand"
            accent="does business, we're there."
            sub="Headquartered in Maharashtra with active client support across Mumbai, Pune, Nagpur, Delhi and Chennai."
          />
          <div className="mt-14">
            <IndiaGlobe />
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
