import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Frequently Asked Questions about IP Registration",
  description:
    "Answers to common questions about trademark, patent, copyright and design registration, timelines, documents, costs and the difference between ™ and ®.",
  path: "/faq",
});

const general = [
  ["Do I really need to register my trademark?", "Registration is not legally mandatory, but it is what gives you enforceable, exclusive rights. Without it, stopping a copycat is far harder and more expensive. For any brand you plan to grow, registration is one of the best value protections available."],
  ["Can TrademarkIndia help businesses outside Maharashtra?", "Absolutely. Intellectual property in India is registered at the national level, so we serve clients in every state. Most of the process is handled online, so your location is never a barrier."],
  ["How is your pricing structured?", "Transparently. Your quote depends on the service, the number of trademark classes and whether you qualify for the government's reduced fee, which individuals, startups and MSMEs do. We share a clear, itemised quote before you commit, with no hidden charges."],
  ["What if my application is objected to?", "Objections are common and rarely fatal. We draft and file a reasoned reply, and represent you at a hearing if needed. Our experience with examination reports is a big part of our 98% success rate."],
];

export default function FAQPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }];
  const allForLd = [...general, ...services.flatMap((s) => s.faqs)];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(allForLd)} />
      <PageHero
        eyebrow="FAQ"
        title="Your questions about IP,"
        accent="answered clearly."
        sub="Everything founders and businesses ask us most, in plain language. Still stuck? Our assistant in the corner is here to help."
        crumbs={crumbs}
      />

      <section className="pb-4">
        <div className="container-x max-w-3xl">
          <SectionHeading title="General" accent="questions." />
          <div className="mt-6">
            <FAQAccordion faqs={general} />
          </div>
        </div>
      </section>

      {services.map((s) => (
        <section key={s.slug} className="py-10">
          <div className="container-x max-w-3xl">
            <h2 className="flex items-center gap-2.5 text-xl font-semibold">
              <Icon name={s.icon} size={20} className="text-[var(--color-gold-deep)]" /> {s.name}
            </h2>
            <div className="mt-5">
              <FAQAccordion faqs={s.faqs} />
            </div>
          </div>
        </section>
      ))}

      <CTASection />
    </>
  );
}
