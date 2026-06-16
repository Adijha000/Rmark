import Image from "next/image";
import { ImageIcon } from "lucide-react";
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

// Tiles: real founder image + tasteful placeholders to be swapped for real photos.
const tiles = [
  { src: "/assets/founder.jpg", caption: "Our founder", span: "row-span-2" },
  { caption: "Client consultations" },
  { caption: "The RMark office" },
  { caption: "Team at work" },
  { caption: "Trademark hearings" },
  { caption: "Awards & recognition" },
  { caption: "Workshops & events" },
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
        <div className="container-x grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] gap-4">
          {tiles.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 60}
              className={`relative rounded-2xl overflow-hidden bg-[var(--color-panel)] border border-[var(--color-line)] group ${t.span || ""}`}
            >
              {t.src ? (
                <Image src={t.src} alt={t.caption} fill className="object-cover object-top group-hover:scale-105 transition duration-500" />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[var(--color-panel)] to-[var(--color-panel-2)]">
                  <ImageIcon size={40} className="text-[var(--color-muted)]/60" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-sm font-medium">{t.caption}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-8">
          <p className="text-xs text-[var(--color-muted)] text-center">
            Placeholders shown. Send us your office and event photos and we will populate the gallery.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
