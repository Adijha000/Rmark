import Link from "next/link";

/**
 * TrademarkIndia.co logo — vector monogram badge + wordmark.
 * A gold roundel echoing the registered trademark ® ring, with a refined
 * geometric "T" monogram, beside the wordmark.
 * variant: "light" (default, for dark backgrounds) | "dark"
 */
export default function Logo({ variant = "light", className = "", showWord = true }) {
  const word = variant === "dark" ? "#0e0e0e" : "#f6f5f2";
  return (
    <Link href="/" aria-label="TrademarkIndia.co home" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <LogoMark className="h-9 w-9 md:h-10 md:w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]" />
      {showWord && (
        <span className="font-display font-bold tracking-tight text-[17px] md:text-[19px] leading-none">
          <span style={{ color: word }}>Trademark</span>
          <span className="gold-text">India</span>
          <span className="gold-text text-[0.7em] align-top font-semibold">.co</span>
        </span>
      )}
    </Link>
  );
}

export function LogoMark({ className = "" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} role="img" aria-label="TrademarkIndia.co">
      <defs>
        <linearGradient id="tiGold" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4dd97" />
          <stop offset="48%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#9a7820" />
        </linearGradient>
      </defs>
      {/* outer ring (the registered-trademark circle) */}
      <circle cx="24" cy="24" r="21.5" stroke="url(#tiGold)" strokeWidth="2.4" />
      {/* inner hairline ring for depth */}
      <circle cx="24" cy="24" r="17" stroke="url(#tiGold)" strokeWidth="1" opacity="0.3" />
      {/* monogram T */}
      <rect x="13.5" y="14" width="21" height="3.4" rx="1.7" fill="url(#tiGold)" />
      <rect x="22.3" y="14" width="3.4" height="20" rx="1.7" fill="url(#tiGold)" />
    </svg>
  );
}
