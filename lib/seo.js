import { company } from "./site";

export const SITE_URL = "https://trademarkindia.co";

export function pageMeta({ title, description, path = "/" }) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: company.legalName,
      images: ["/og-image.png"],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.legalName,
    url: SITE_URL,
    telephone: company.phone,
    email: company.email,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/icon.png`,
    description:
      "TrademarkIndia is an intellectual property services firm specialising in trademark, patent, copyright and design registration, IP litigation and ISO certification across India.",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.pin,
      addressCountry: "IN",
    },
    areaServed: "IN",
    priceRange: "₹₹",
  };
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function serviceLd(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    provider: { "@type": "ProfessionalService", name: company.legalName, url: SITE_URL },
    areaServed: "IN",
    description: service.short,
    url: `${SITE_URL}/services/${service.slug}`,
  };
}

export function faqLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
