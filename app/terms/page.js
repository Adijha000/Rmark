import LegalLayout from "@/components/LegalLayout";
import { pageMeta } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of Use",
  description: "The terms that govern your use of the TrademarkIndia website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Use"
      updated="June 2026"
      crumbs={[{ name: "Home", path: "/" }, { name: "Terms of Use", path: "/terms" }]}
      sections={[
        ["Acceptance of terms", `By accessing or using the ${company.legalName} website and services, you agree to these Terms of Use. If you do not agree, please do not use our website or services.`],
        ["Our services", "TrademarkIndia provides intellectual property consultation and filing assistance, including trademark, patent, copyright and design registration, IP enforcement support and ISO certification consultation. The scope of any engagement is defined in the quote or agreement we share with you."],
        ["Your responsibilities", "You agree to provide accurate, complete information and the documents required for your matter. You are responsible for the truthfulness of the information you supply, and for reviewing applications before they are filed where we ask you to."],
        ["Fees and payments", "Fees are as set out in your quote and are exclusive of government and statutory charges unless stated otherwise. Government fees, once paid to a registry, are generally not refundable."],
        ["Intellectual property of this website", "All content on this website, including text, graphics, logos and design, belongs to TrademarkIndia and may not be copied or reproduced without permission."],
        ["Limitation of liability", "Outcomes in intellectual property matters depend on factors outside our control, including registry decisions and the actions of third parties. While we apply professional care and diligence, we do not guarantee any specific outcome. Our liability is limited to the fees paid to us for the relevant service."],
        ["Governing law", "These terms are governed by the laws of India, and any disputes are subject to the jurisdiction of the courts at Ch. Sambhajinagar, Maharashtra."],
        ["Contact", `Questions about these terms? Email ${company.email} or call ${company.phone}.`],
      ]}
    />
  );
}
