import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "./Icon";
import Tilt from "./Tilt";

export default function ServiceCard({ service }) {
  return (
    <Tilt className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="card card-hover card-glow p-7 md:p-8 group flex flex-col h-full"
      >
        <span className="chip w-13 h-13 w-[52px] h-[52px]">
          <Icon name={service.icon} size={24} />
        </span>
        <h3 className="mt-6 text-lg font-semibold flex items-center gap-1.5 text-[var(--color-ink)]">
          {service.name}
          <ArrowUpRight size={17} className="text-[var(--color-gold-light)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
        </h3>
        <p className="mt-2.5 text-sm text-[var(--color-body)] leading-relaxed flex-1">{service.short}</p>
        <span className="mt-5 text-sm font-medium text-[var(--color-gold-light)] link-underline self-start">Learn more</span>
      </Link>
    </Tilt>
  );
}
