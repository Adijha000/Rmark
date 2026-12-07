import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { company } from "@/lib/site";
import { images } from "@/lib/images";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact TrademarkIndia · Free IP Consultation",
  description:
    "Talk to TrademarkIndia about trademark, patent, copyright or design registration. Call +91 93719 37169, email info@trademarkindia.co, or message us on WhatsApp.",
  path: "/contact",
});

const mapsQuery = encodeURIComponent("CIDCO Officers Society, Town Centre, Chhatrapati Sambhajinagar, Maharashtra 431001");

export default function ContactPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];
  const items = [
    [MapPin, "Visit us", `${company.address.line1}, ${company.address.line2} ${company.address.pin}`],
    [Phone, "Call us", company.phone, `tel:${company.phoneRaw}`],
    [Mail, "Email us", company.email, `mailto:${company.email}`],
    [Clock, "Office hours", company.hours],
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="Contact"
        title="Let's protect"
        accent="what you've built."
        sub="Book a free consultation with no obligation. Tell us about your brand and we will tell you exactly what protection you need."
        crumbs={crumbs}
      />

      <section className="pb-8">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          {/* Info */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal className="relative rounded-2xl overflow-hidden h-40 border border-[var(--color-line)]">
              <Image
                src={images.documentReview.src}
                alt={images.documentReview.alt}
                fill
                sizes="(min-width: 1024px) 460px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(8,8,10,0.75), transparent 60%)" }} />
            </Reveal>
            {items.map(([Ic, label, value, href], i) => (
              <Reveal key={label} delay={i * 70} className="card p-5 flex items-start gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[var(--color-gold-tint)] grid place-items-center text-[var(--color-gold-deep)]">
                  <Ic size={20} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{label}</p>
                  {href ? (
                    <a href={href} className="text-[var(--color-ink)] font-medium hover:text-[var(--color-gold-deep)]">{value}</a>
                  ) : (
                    <p className="text-[var(--color-ink)] font-medium">{value}</p>
                  )}
                </div>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <a
                href={`https://wa.me/${company.phoneRaw}?text=${encodeURIComponent("Hi TrademarkIndia, I'd like a free consultation about IP services.")}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold w-full justify-center"
              >
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16">
        <div className="container-x">
          <Reveal className="rounded-3xl overflow-hidden border border-[var(--color-line)] h-[360px]">
            <iframe
              title="TrademarkIndia location"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
