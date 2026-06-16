import Breadcrumbs from "./Breadcrumbs";
import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, accent, sub, crumbs }) {
  return (
    <section className="relative pt-28 md:pt-36 pb-12 md:pb-16 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[var(--color-gold-tint)] blur-3xl opacity-60 -z-10" />
      <div className="container-x">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <Reveal className="max-w-3xl mt-5">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="text-4xl md:text-6xl leading-[1.04] tracking-tight">
            {title} {accent && <span className="serif-accent">{accent}</span>}
          </h1>
          {sub && <p className="lead mt-5 max-w-2xl">{sub}</p>}
        </Reveal>
      </div>
    </section>
  );
}
