"use client";
import { Phone } from "lucide-react";
import { company } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

// Persistent click-to-call / WhatsApp bar for mobile — the fastest path to a
// lead when someone is browsing on their phone. Desktop already has CTAs in
// the navbar, so this stays mobile-only.
export default function StickyMobileCTA() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-[55] grid grid-cols-2 bg-[var(--color-bg)]/95 backdrop-blur-xl border-t border-[var(--color-line)] [padding-bottom:env(safe-area-inset-bottom)]">
      <a
        href={`tel:${company.phoneRaw}`}
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-[var(--color-ink)] border-r border-[var(--color-line)]"
      >
        <Phone size={16} /> Call
      </a>
      <a
        href={`https://wa.me/${company.phoneRaw}?text=${encodeURIComponent("Hi TrademarkIndia, I'd like a free consultation about IP services.")}`}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold"
        style={{ color: "#161200", background: "linear-gradient(100deg, var(--color-gold-light), var(--color-gold))" }}
      >
        <WhatsAppIcon size={16} /> WhatsApp
      </a>
    </div>
  );
}
