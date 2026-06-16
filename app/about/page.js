import Image from "next/image";
import { Target, Eye, Heart } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import StatStrip from "@/components/StatStrip";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { whyChooseUs, company } from "@/lib/site";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About RMark — India's Trusted IP Firm",
  description:
    "For over 12 years RMark has helped 5,000+ businesses protect their brands through trademark, patent, copyright and design registration across India.",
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
        sub="RMark is an intellectual property firm built on a single belief: every business — no matter its size — deserves expert, honest protection for the ideas that make it unique."
        crumbs={crumbs}
      />

      {/* Story */}
      <section className="pb-8">
        <div className="container-x grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="ring-motif relative w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden bg-[var(--color-sand)]">
              <Image src="/assets/founder.jpg" alt="RMark founder" fill className="object-cover object-top" />
            </div>
          </Reveal>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Our story" title="Twelve years of protecting" accent="India's brands." />
            <div className="mt-5 space-y-4 text-[var(--color-body)] leading-relaxed">
              <p>
                RMark began with a frustration that many founders know well: protecting your own brand felt confusing, slow and unnecessarily expensive. We set out to fix that — to make world-class intellectual property advice accessible to startups, MSMEs and established businesses alike.
              </p>
              <p>
                Over the past twelve years we've filed more than 8,500 trademarks and guided over 5,000 clients through trademark, patent, copyright and design registration, IP disputes and ISO certification. Headquartered in Ch. Sambhajinagar, Maharashtra, we serve clients across every state in India.
              </p>
              <p>
                We stay focused. Intellectual property is the only thing we do — and that focus is exactly why our clients trust us with their most valuable asset.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            [Target, "Our mission", "To deliver expert, technology-enabled IP services and clear, strategic guidance that consistently exceeds what our clients expect."],
            [Eye, "Our vision", "A stronger India where every innovator's intellectual property is protected, valued and respected — fuelling a culture of fearless innovation."],
            [Heart, "Our values", "Honesty over upselling, clarity over jargon, and a genuine commitment to staying on your team long after the certificate arrives."],
          ].map(([Ic, title, text], i) => (
            <Reveal key={title} delay={i * 90} className="card p-7">
              <span className="w-12 h-12 rounded-xl bg-[var(--color-gold-tint)] grid place-items-center text-[var(--color-gold-deep)]">
                <Ic size={22} />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="section bg-[var(--color-ink)]">
        <div className="container-x">
          <p className="eyebrow !text-[var(--color-gold-light)] text-center mb-3">By the numbers</p>
          <h2 className="text-center text-white text-3xl md:text-4xl mb-12">A track record you can <span className="serif-accent">count on.</span></h2>
          <StatStrip dark />
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="Why choose RMark" title="What working with us" accent="actually feels like." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {whyChooseUs.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={i * 60} className="card p-6">
                <Icon name={icon} size={22} className="text-[var(--color-gold-deep)]" />
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-[var(--color-body)] leading-relaxed">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
