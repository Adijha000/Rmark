import { Building2, Rocket, Store, Cpu, Palette, Utensils } from "lucide-react";

const clients = [
  ["Startups", Rocket],
  ["MSMEs", Store],
  ["Tech companies", Cpu],
  ["Manufacturers", Building2],
  ["Creators & studios", Palette],
  ["Food & FMCG", Utensils],
];

// Marquee of the kinds of clients TrademarkIndia serves (honest, no fabricated brand logos).
export default function TrustBar() {
  const row = [...clients, ...clients];
  return (
    <div className="relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="marquee-track gap-12">
        {row.map(([label, Ic], i) => (
          <div key={i} className="flex items-center gap-2.5 text-[var(--color-muted)] whitespace-nowrap hover:text-[var(--color-gold-light)] transition">
            <Ic size={18} className="text-[var(--color-gold)]" />
            <span className="text-sm font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
