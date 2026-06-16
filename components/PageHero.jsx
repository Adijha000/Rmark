import Breadcrumbs from "./Breadcrumbs";
import Reveal from "./Reveal";
import GlowOrbs from "./GlowOrbs";

export default function PageHero({ eyebrow, title, accent, sub, crumbs }) {
  return (
    <section className="relative pt-32 md:pt-44 pb-14 md:pb-20 overflow-hidden">
      <GlowOrbs />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold-deep)]/40 to-transparent" />
      <div className="container-x">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <Reveal className="max-w-3xl mt-6" variant="blur">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="text-4xl md:text-6xl leading-[1.03] tracking-tight">
            {title} {accent && <span className="serif-accent">{accent}</span>}
          </h1>
          {sub && <p className="lead mt-6 max-w-2xl">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}
