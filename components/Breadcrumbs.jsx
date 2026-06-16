import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--color-muted)] flex-wrap">
      {items.map((it, i) => (
        <span key={it.path} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight size={13} className="opacity-60" />}
          {i === items.length - 1 ? (
            <span className="text-[var(--color-ink-soft)] font-medium">{it.name}</span>
          ) : (
            <Link href={it.path} className="hover:text-[var(--color-gold-deep)]">{it.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
