import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Icon from "./Icon";
import { company, services, nav, socials } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-ink)] text-white/70">
      <div className="container-x py-16 grid gap-12 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-4">
          <Image src="/assets/logo-white.png" alt="RMark — Trademark Co." width={600} height={250} className="h-10 w-auto" />
          <p className="mt-5 text-sm leading-relaxed max-w-xs">
            {company.tagline}. India's trusted partner for trademark, patent, copyright and design protection — for over 12 years.
          </p>
          <div className="flex gap-3 mt-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-white/15 grid place-items-center hover:bg-[var(--color-gold)] hover:border-[var(--color-gold)] hover:text-white transition"
              >
                <Icon name={s.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="md:col-span-3">
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase mb-4 text-xs">Services</h4>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-[var(--color-gold-light)] transition">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="md:col-span-2">
          <h4 className="text-white text-xs font-semibold tracking-wide uppercase mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            {nav.filter((n) => !n.mega).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-[var(--color-gold-light)] transition">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h4 className="text-white text-xs font-semibold tracking-wide uppercase mb-4">Get in touch</h4>
          <ul className="space-y-3.5 text-sm">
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

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {year} {company.legalName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white/80">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/80">Terms of Use</Link>
            <Link href="/disclaimer" className="hover:text-white/80">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
