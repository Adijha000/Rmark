import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "./Icon";

export default function ServiceCard({ service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card card-hover p-6 md:p-7 group flex flex-col h-full"
    >
      <span className="w-12 h-12 rounded-xl bg-[var(--color-gold-tint)] grid place-items-center text-[var(--color-gold-deep)] group-hover:bg-[var(--color-gold)] group-hover:text-white transition">
        <Icon name={service.icon} size={22} />
      </span>
      <h3 className="mt-5 text-lg font-semibold flex items-center gap-1.5">
        {service.name}
        <ArrowUpRight size={17} className="text-[var(--color-muted)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
      </h3>
      <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed flex-1">{service.short}</p>
      <span className="mt-4 text-sm font-medium text-[var(--color-gold-deep)] link-underline self-start">Learn more</span>
    </Link>
  );
}
