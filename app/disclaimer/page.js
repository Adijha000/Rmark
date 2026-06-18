import LegalLayout from "@/components/LegalLayout";
import { pageMeta } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata = pageMeta({
  title: "Disclaimer",
  description: "Important information about the nature of TrademarkIndia's services.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalLayout
      title="Disclaimer"
      updated="June 2026"
      crumbs={[{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer" }]}
      sections={[
        ["Nature of our services", `${company.legalName} provides professional intellectual property consultation and filing assistance services. We help you prepare and file applications and represent you in dealings with the relevant registries.`],
        ["Not a substitute for tailored legal advice", "The information on this website is provided for general awareness and does not constitute formal legal opinion or advice on your specific situation. For advice tailored to your circumstances, please speak to us directly so we can review the details of your matter."],
        ["No guaranteed outcomes", "Registration and enforcement outcomes depend on statutory requirements, registry discretion and the actions of third parties that are outside our control. Any timelines or success rates mentioned are indicative, based on our past experience, and are not a promise of a particular result in your matter."],
        ["Accuracy of information", "We make every effort to keep the information on this website accurate and current, but laws, fees and procedures change. We do not warrant that all content is complete or up to date at all times."],
        ["External links", "Our website may link to the websites of third parties, such as government registries. We are not responsible for the content or practices of those websites."],
        ["Contact", `If anything here is unclear, we're happy to explain. Email ${company.email} or call ${company.phone}.`],
      ]}
    />
  );
}
