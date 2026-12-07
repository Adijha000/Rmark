"use client";
import { company } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const WA_LINK = `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(
  "Hi TrademarkIndia, I would like to know more about your IP services."
)}`;

// Floating launcher — a direct WhatsApp link, not an in-site chat panel.
export default function ChatWidget() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with TrademarkIndia on WhatsApp"
      className="fixed bottom-20 lg:bottom-5 right-5 z-[60] w-[60px] h-[60px] rounded-full grid place-items-center transition hover:scale-105"
      style={{ background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold-deep))", boxShadow: "0 12px 36px -8px rgba(212,175,55,0.6)" }}
    >
      <span className="absolute inset-0 rounded-full ping-ring" style={{ background: "rgba(212,175,55,0.4)" }} />
      <span className="relative text-[#161200]">
        <WhatsAppIcon size={28} />
      </span>
      <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[var(--color-bg)]" />
    </a>
  );
}
