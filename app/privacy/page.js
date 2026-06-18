import LegalLayout from "@/components/LegalLayout";
import { pageMeta } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How TrademarkIndia collects, uses and protects your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="June 2026"
      crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }]}
      sections={[
        ["Introduction", `This Privacy Policy explains how ${company.legalName} ("TrademarkIndia", "we", "us") collects, uses and safeguards the information you share with us when you use our website or engage our intellectual property services.`],
        ["Information we collect", "We collect information you provide directly, such as your name, phone number, email address, business details and the documents required to file your applications. We also collect basic technical data, such as your browser type and pages visited, to improve our website."],
        ["How we use your information", "We use your information to provide and manage our services, prepare and file applications on your behalf, communicate with you about your matters, respond to enquiries, and comply with our legal obligations. We do not sell your personal information to third parties."],
        ["Sharing your information", "We share information only as needed to deliver our services, for example with the relevant government registries such as the Trade Marks Registry or Patent Office, and with professional partners bound by confidentiality. We may also disclose information where required by law."],
        ["Data security", "We take reasonable technical and organisational measures to protect your information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security."],
        ["Your rights", "You may request access to, correction of, or deletion of your personal information, subject to our legal and regulatory obligations to retain certain records. To make a request, contact us using the details below."],
        ["Contact us", `For any questions about this policy, email us at ${company.email} or call ${company.phone}.`],
      ]}
    />
  );
}
