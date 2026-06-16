"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import Logo from "./Logo";
import Icon from "./Icon";
import { nav, services, company } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[var(--color-bg)]/95 backdrop-blur border-b border-[var(--color-line)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-16 md:h-[72px]">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) =>
            item.mega ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-medium rounded-full flex items-center gap-1 transition ${
                    pathname.startsWith("/services") ? "text-[var(--color-gold-deep)]" : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {item.label}
                  <ChevronDown size={15} className={`transition ${megaOpen ? "rotate-180" : ""}`} />
                </Link>
                {megaOpen && <MegaMenu />}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`px-3.5 py-2 text-sm font-medium rounded-full transition ${
                  pathname === item.href ? "text-[var(--color-gold-deep)]" : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${company.phoneRaw}`} className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-gold-deep)]">
            <Phone size={15} /> {company.phone}
          </a>
          <Link href="/contact" className="btn btn-gold">
            Free Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 -mr-2 text-[var(--color-ink)]"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-bg)] border-t border-[var(--color-line)] max-h-[calc(100vh-64px)] overflow-y-auto pop-in">
          <div className="container-x py-4 flex flex-col gap-1">
            {nav.map((item) =>
              item.mega ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileServices((v) => !v)}
                    className="w-full flex items-center justify-between py-3 text-[15px] font-medium text-[var(--color-ink)]"
                  >
                    {item.label}
                    <ChevronDown size={18} className={`transition ${mobileServices ? "rotate-180" : ""}`} />
                  </button>
                  {mobileServices && (
                    <div className="pl-3 pb-2 flex flex-col gap-0.5">
                      {services.map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-2.5 py-2.5 text-sm text-[var(--color-body)]">
                          <Icon name={s.icon} size={16} className="text-[var(--color-gold-deep)]" />
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} href={item.href} className="py-3 text-[15px] font-medium text-[var(--color-ink)]">
                  {item.label}
                </Link>
              )
            )}
            <a href={`tel:${company.phoneRaw}`} className="py-3 text-[15px] font-medium text-[var(--color-gold-deep)] flex items-center gap-2">
              <Phone size={16} /> {company.phone}
            </a>
            <Link href="/contact" className="btn btn-gold w-full justify-center mt-2">
              Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MegaMenu() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]">
      <div className="card p-3 shadow-2xl shadow-black/10 pop-in">
        <div className="grid grid-cols-2 gap-1">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--color-sand)] transition group"
            >
              <span className="shrink-0 w-9 h-9 rounded-lg bg-[var(--color-gold-tint)] grid place-items-center text-[var(--color-gold-deep)] group-hover:bg-[var(--color-gold)] group-hover:text-white transition">
                <Icon name={s.icon} size={18} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[var(--color-ink)]">{s.name}</span>
                <span className="block text-xs text-[var(--color-muted)] leading-snug mt-0.5 line-clamp-2">{s.short}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link href="/services" className="mt-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium text-[var(--color-gold-deep)] border-t border-[var(--color-line)]">
          View all services
        </Link>
      </div>
    </div>
  );
}
