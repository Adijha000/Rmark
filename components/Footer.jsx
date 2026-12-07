import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Icon from "./Icon";
import Logo from "./Logo";
import CTAButton from "./CTAButton";
import ScrollTopButton from "./ScrollTopButton";
import { company, services, nav, socials } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-[var(--color-bg-2)] border-t border-[var(--color-line)] overflow-hidden">
      <div className="orb pulse-glow" style={{ width: 500, height: 500, top: "-40%", left: "30%", background: "radial-gradient(circle, rgba(212,175,55,0.08), transparent 70%)" }} />

      {/* Top CTA strip */}
      <div className="relative container-x pt-16 md:pt-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-14 md:pb-16 border-b border-[var(--color-line)]">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-2xl md:text-3xl text-[var(--color-ink)]">
              Ready to protect what you've built?
            </p>
            <p className="mt-2 text-sm text-[var(--color-body)]">Free consultation · reply within 2 business hours.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <CTAButton href="/contact" variant="gold" icon="ArrowRight">Get Started</CTAButton>
            <CTAButton href={`tel:${company.phoneRaw}`} variant="outline" icon="Phone">{company.phone}</CTAButton>
          </div>
        </div>
      </div>

      {/* Oversized watermark wordmark, a quiet premium signature */}
      <p
        aria-hidden
        className="hidden lg:block absolute -bottom-6 left-1/2 -translate-x-1/2 font-display font-bold whitespace-nowrap select-none pointer-events-none"
        style={{ fontSize: "9rem", color: "var(--color-ink)", opacity: 0.025, letterSpacing: "-0.02em" }}
      >
        TrademarkIndia
      </p>

      <div className="relative container-x py-16 md:py-20 grid gap-12 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-4">
          <Logo variant="light" />
          <p className="mt-6 text-sm leading-relaxed max-w-xs text-[var(--color-body)]">
            {company.tagline}. India's trusted partner for trademark, patent, copyright and design protection for over twelve years.
          </p>
          <div className="flex gap-3 mt-7">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-10 h-10 rounded-full border border-[var(--color-line)] grid place-items-center text-[var(--color-body)] hover:text-[#161200] hover:bg-[var(--color-gold)] hover:border-[var(--color-gold)] transition"
              >
                <Icon name={s.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="md:col-span-3">
          <h4 className="text-[var(--color-ink)] text-xs font-semibold tracking-[0.18em] uppercase mb-5">Services</h4>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-[var(--color-body)] hover:text-[var(--color-gold-light)] transition">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="md:col-span-2">
          <h4 className="text-[var(--color-ink)] text-xs font-semibold tracking-[0.18em] uppercase mb-5">Company</h4>
          <ul className="space-y-3 text-sm">
            {nav.filter((n) => !n.mega).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-[var(--color-body)] hover:text-[var(--color-gold-light)] transition">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h4 className="text-[var(--color-ink)] text-xs font-semibold tracking-[0.18em] uppercase mb-5">Get in touch</h4>
          <ul className="space-y-4 text-sm text-[var(--color-body)]">
            <li className="flex gap-3">
              <MapPin size={17} className="shrink-0 mt-0.5 text-[var(--color-gold-light)]" />
              <span>{company.address.line1}, {company.address.line2} {company.address.pin}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={17} className="shrink-0 text-[var(--color-gold-light)]" />
              <a href={`tel:${company.phoneRaw}`} className="hover:text-[var(--color-gold-light)]">{company.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail size={17} className="shrink-0 text-[var(--color-gold-light)]" />
              <a href={`mailto:${company.email}`} className="hover:text-[var(--color-gold-light)]">{company.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock size={17} className="shrink-0 text-[var(--color-gold-light)]" />
              <span>{company.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-[var(--color-line)]">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-muted)]">
          <p>© {year} {company.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[var(--color-gold-light)]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--color-gold-light)]">Terms of Use</Link>
            <Link href="/disclaimer" className="hover:text-[var(--color-gold-light)]">Disclaimer</Link>
            <ScrollTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
