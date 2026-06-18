import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { services, howItWorks } from "@/lib/site";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "IP Services · Trademark, Patent, Copyright, Design, ISO",
  description:
    "Explore TrademarkIndia's intellectual property services: trademark, patent, copyright and design registration, IP litigation and ISO certification across India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="Our services"
        title="Everything you need to protect"
        accent="what you've built."
        sub="Six focused intellectual property services, delivered by specialists who do this every day."
        crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]}
      />

      <section className="pb-8">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading center eyebrow="How it works" title="A clear path from idea to" accent="registered right." />
          <div className="mt-14">
            <ProcessSteps steps={howItWorks} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
