import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Gallery · RMark Office & Moments",
  description: "A look inside RMark, our office, our team and moments with the clients we have helped protect.",
  path: "/gallery",
});

// Real photos from the RMark office and events.
const tiles = [
  { src: "/assets/gallery/gal5.jpg", caption: "The RMark team", span: "md:col-span-2 md:row-span-2" },
  { src: "/assets/gallery/gal4.jpg", caption: "Inside the office" },
  { src: "/assets/gallery/gal2.jpg", caption: "Client consultation" },
  { src: "/assets/gallery/gal7.jpg", caption: "Our founder's cabin" },
  { src: "/assets/gallery/gal1.jpg", caption: "Celebrating together" },
  { src: "/assets/gallery/gal6.jpg", caption: "A moment at work" },
  { src: "/assets/gallery/gal3.jpg", caption: "Team celebrations" },
];

export default function GalleryPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="Gallery"
        title="A look inside"
        accent="RMark."
        sub="Our office, our people and a few moments from twelve years of protecting India's brands."
        crumbs={crumbs}
      />

      <section className="pb-8">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-4">
          {tiles.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 70}
              variant="scale"
              className={`relative rounded-2xl overflow-hidden bg-[var(--color-panel)] border border-[var(--color-line)] group ${t.span || ""}`}
            >
              <Image src={t.src} alt={t.caption} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(8,8,10,0.85))" }} />
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-500">
                <p className="text-white text-sm font-medium">{t.caption}</p>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-transparent group-hover:ring-[rgba(212,175,55,0.4)] transition duration-500 rounded-2xl" />
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
