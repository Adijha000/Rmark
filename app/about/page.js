import Image from "next/image";
import { Target, Eye, Heart } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import StatStrip from "@/components/StatStrip";
import Reveal from "@/components/Reveal";
import GlowOrbs from "@/components/GlowOrbs";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { whyChooseUs } from "@/lib/site";
import { images } from "@/lib/images";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About TrademarkIndia · India's Trusted IP Firm",
  description:
    "For over 12 years TrademarkIndia has helped 5,000+ businesses protect their brands through trademark, patent, copyright and design registration across India.",
  path: "/about",
});

export default function AboutPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="About us"
        title="We make intellectual property"
        accent="simple, safe & ownable."
        sub="TrademarkIndia is an intellectual property firm built on a single belief: every business, no matter its size, deserves expert and honest protection for the ideas that make it unique."
        crumbs={crumbs}
      />

      {/* Story */}
      <section className="pb-8">
        <div className="container-x grid lg:grid-cols-12 gap-14 items-center">
          <Reveal variant="left" className="lg:col-span-6">
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden grad-border">
              <Image
                src={images.officeMeeting.src}
                alt={images.officeMeeting.alt}
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(190deg, transparent 45%, rgba(8,8,10,0.92) 100%)" }} />
              <span className="absolute -top-6 -right-4 font-serif italic text-[9rem] leading-none text-[rgba(212,175,55,0.1)] select-none">®</span>
              <div className="absolute inset-x-0 bottom-0 px-7 pb-7 flex items-center gap-3">
                <span className="w-11 h-11 shrink-0 rounded-full grid place-items-center bg-[var(--color-bg)] border border-[rgba(212,175,55,0.4)]">
                  <LogoMark className="w-6 h-6" />
                </span>
                <div>
                  <p className="font-display font-bold text-lg leading-tight">
                    <span className="text-[var(--color-ink)]">TrademarkIndia</span><span className="gold-text">.co</span>
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">Protecting your brand, securing your future.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Our story" title="Twelve years of protecting" accent="India's brands." />
            <div className="mt-6 space-y-4 text-[var(--color-body)] leading-relaxed">
              <p>
                TrademarkIndia began with a frustration that many founders know well: protecting your own brand felt confusing, slow and unnecessarily expensive. We set out to fix that and to make world class intellectual property advice accessible to startups, MSMEs and established businesses alike.
              </p>
              <p>
                Over the past twelve years we have filed more than 8,500 trademarks and guided over 5,000 clients through trademark, patent, copyright and design registration, IP disputes and ISO certification. Headquartered in Ch. Sambhajinagar, Maharashtra, we serve clients across every state in India.
              </p>
              <p>
                We stay focused. Intellectual property is the only thing we do, and that focus is exactly why our clients trust us with their most valuable asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            [Target, "Our mission", "To deliver expert, technology led IP services and clear, strategic guidance that consistently exceeds what our clients expect."],
            [Eye, "Our vision", "A stronger India where every innovator's intellectual property is protected, valued and respected, fuelling a culture of fearless innovation."],
            [Heart, "Our values", "Honesty over upselling, clarity over jargon, and a genuine commitment to staying on your team long after the certificate arrives."],
          ].map(([Ic, title, text], i) => (
            <Reveal key={title} delay={i * 100} variant="up" className="card card-glow p-7">
              <span className="chip w-12 h-12"><Ic size={22} /></span>
              <h3 className="mt-5 text-lg font-semibold text-[var(--color-ink)]">{title}</h3>
              <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="section bg-[var(--color-bg-2)] relative overflow-hidden">
        <GlowOrbs />
        <div className="container-x">
          <div className="text-center mb-4"><p className="eyebrow center">By the numbers</p></div>
          <h2 className="text-center text-3xl md:text-4xl mb-14">A track record you can <span className="serif-accent">count on.</span></h2>
          <StatStrip />
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="Why choose TrademarkIndia" title="What working with us" accent="actually feels like." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {whyChooseUs.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 70} variant="up" className="card card-glow p-6">
                <span className="chip w-11 h-11"><Icon name={icon} size={20} /></span>
                <h3 className="mt-5 text-base font-semibold text-[var(--color-ink)]">{title}</h3>
                <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
