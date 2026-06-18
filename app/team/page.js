import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { team } from "@/lib/site";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Team · IP Experts at TrademarkIndia.co",
  description: "Meet the trademark attorneys, patent specialists and client success experts behind TrademarkIndia.co.",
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

      <section className="pb-8">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(([role, bio, initials], i) => (
            <Reveal key={role} delay={i * 90} variant="up" className="card card-hover card-glow p-7 text-center">
              <span
                className="mx-auto w-20 h-20 rounded-full grid place-items-center font-display font-bold text-2xl text-[#161200]"
                style={{ background: "linear-gradient(135deg, var(--color-gold-light), var(--color-gold-deep))", boxShadow: "0 0 30px -8px rgba(212,175,55,0.6)" }}
              >
                {initials}
              </span>
              <h3 className="mt-5 font-semibold text-[var(--color-ink)]">{role}</h3>
              <p className="mt-2 text-sm text-[var(--color-body)] leading-relaxed">{bio}</p>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-10">
          <p className="text-xs text-[var(--color-muted)] text-center">
            Share your team members' names and we will add them here.
          </p>
        </div>
      </section>

      <CTASection title="Want to work with people who" accent="actually care?" />
    </>
  );
}
