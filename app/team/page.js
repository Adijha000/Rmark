import Image from "next/image";
import { User } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { team } from "@/lib/site";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Team · IP Experts at RMark",
  description: "Meet the trademark attorneys, patent specialists and client success experts behind RMark.",
  path: "/team",
});

export default function TeamPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Our Team", path: "/team" }];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="Our team"
        title="The specialists behind"
        accent="every filing."
        sub="A focused team of IP professionals who live and breathe trademarks, patents and brand protection, and treat your brand like their own."
        crumbs={crumbs}
      />

      {/* Real team group photo */}
      <section className="pb-12">
        <div className="container-x">
          <Reveal variant="scale" className="relative rounded-3xl overflow-hidden border border-[var(--color-line)] aspect-[16/7]">
            <Image src="/assets/gallery/gal5.jpg" alt="The RMark team" fill priority sizes="100vw" className="object-cover object-top" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 45%, rgba(8,8,10,0.85))" }} />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-10">
              <p className="serif-accent text-lg md:text-2xl">One team, entirely focused on protecting your brand.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(([role, bio, photo], i) => (
            <Reveal key={role} delay={i * 80} className="card card-hover overflow-hidden">
              <div className="aspect-[4/5] bg-[var(--color-panel-2)] relative grid place-items-center">
                {photo ? (
                  <Image src={photo} alt={role} fill className="object-cover object-top" />
                ) : (
                  <User size={56} className="text-[var(--color-line)]" />
                )}
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[var(--color-ink)]">{role}</h3>
                <p className="mt-1.5 text-sm text-[var(--color-body)] leading-relaxed">{bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-8">
          <p className="text-xs text-[var(--color-muted)] text-center">
            Want your team's real names and photos here? Share them and we'll drop them straight in.
          </p>
        </div>
      </section>

      <CTASection title="Want to work with people who" accent="actually care?" />
    </>
  );
}
