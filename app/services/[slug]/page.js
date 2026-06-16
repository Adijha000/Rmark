import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion from "@/components/FAQAccordion";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CTAButton from "@/components/CTAButton";
import JsonLd from "@/components/JsonLd";
import { services, serviceBySlug } from "@/lib/site";
import { pageMeta, breadcrumbLd, serviceLd, faqLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.name} in India`,
    description: s.short,
    path: `/services/${s.slug}`,
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: s.name, path: `/services/${s.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(s.faqs)} />

      <PageHero eyebrow="IP Service" title={s.name} sub={s.hero} crumbs={crumbs} />

      {/* Overview + facts */}
      <section className="pb-4">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="w-14 h-14 rounded-2xl bg-[var(--color-gold-tint)] grid place-items-center text-[var(--color-gold-deep)] mb-5">
                <Icon name={s.icon} size={26} />
              </span>
              <p className="text-lg leading-relaxed text-[var(--color-ink-soft)]">{s.overview}</p>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="card card-glow p-6 md:p-7 bg-[var(--color-panel-2)]">
              <p className="eyebrow mb-4">At a glance</p>
              <dl className="space-y-4">
                {s.facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 pb-4 border-b border-[var(--color-line)] last:border-0 last:pb-0">
                    <dt className="text-sm text-[var(--color-muted)]">{k}</dt>
                    <dd className="text-sm font-medium text-[var(--color-ink)] text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <CTAButton href="/contact" variant="gold" icon="ArrowRight" className="w-full justify-center mt-6">
                Get started
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What's included */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="What's included" title="Everything this service" accent="covers." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {s.subServices.map((item, i) => (
              <Reveal key={item} delay={i * 50} className="flex items-start gap-3 card p-5">
                <CheckCircle2 size={20} className="shrink-0 text-[var(--color-gold)] mt-0.5" />
                <span className="text-sm font-medium text-[var(--color-ink-soft)]">{item}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-[var(--color-bg-2)]">
        <div className="container-x">
          <SectionHeading center eyebrow="The process" title="How we get you" accent="protected." />
          <div className="mt-14">
            <ProcessSteps steps={s.process} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions, " accent="answered." sub="Still unsure? Our assistant in the corner can help, or talk to our team directly." />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={s.faqs} />
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="pb-4">
        <div className="container-x">
          <SectionHeading eyebrow="Explore more" title="Other ways we" accent="protect you." />
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="card card-hover p-6 group">
                <span className="w-11 h-11 rounded-xl bg-[var(--color-gold-tint)] grid place-items-center text-[var(--color-gold-deep)]">
                  <Icon name={o.icon} size={20} />
                </span>
                <h3 className="mt-4 font-semibold flex items-center gap-1.5">
                  {o.name} <ArrowRight size={15} className="opacity-0 group-hover:opacity-100 transition" />
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-body)] line-clamp-2">{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
