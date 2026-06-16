import PageHero from "./PageHero";

// sections: array of [heading, ...paragraphs]
export default function LegalLayout({ title, crumbs, updated, sections }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={crumbs} />
      <section className="pb-20">
        <div className="container-x max-w-3xl">
          {updated && <p className="text-sm text-[var(--color-muted)] mb-8">Last updated: {updated}</p>}
          <div className="space-y-8">
            {sections.map(([heading, ...paras]) => (
              <div key={heading}>
                <h2 className="text-xl font-semibold mb-3">{heading}</h2>
                {paras.map((p, i) => (
                  <p key={i} className="text-[var(--color-body)] leading-relaxed mb-3">{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
