// ============================================================
// TrademarkIndia — single source of truth for copy, services, data.
// Content is original, grounded in Indian IP law. No copied text.
// Visible copy is free of hyphens and dashes (slugs/URLs keep hyphens).
// ============================================================

export const company = {
  name: "TrademarkIndia.co",
  brand: "TrademarkIndia",
  legalName: "TrademarkIndia.co",
  tagline: "Protecting Your Brand, Securing Your Future",
  phone: "+91 80807 22422",
  phoneRaw: "918080722422",
  email: "info@trademarkindia.co",
  website: "https://trademarkindia.co",
  address: {
    line1: "A 15, PTC (Prozone Trade Centre), Prozone Mall",
    line2: "Chikhalthana, Ch. Sambhajinagar (Aurangabad)",
    city: "Ch. Sambhajinagar",
    state: "Maharashtra",
    pin: "431001",
    country: "India",
  },
  hours: "Mon to Sat, 10:00 AM to 7:00 PM IST",
};

export const stats = [
  { value: "12+", label: "Years of experience" },
  { value: "5,000+", label: "Brands protected" },
  { value: "8,500+", label: "Trademarks filed" },
  { value: "98%", label: "Success rate" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Our Team", href: "/team" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://facebook.com", icon: "Facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "Instagram" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "Twitter", href: "https://twitter.com", icon: "Twitter" },
];

// ------------------------------------------------------------
// Services (6 real TrademarkIndia offerings, each a full page)
// ------------------------------------------------------------
export const services = [
  {
    slug: "trademark-registration",
    icon: "BadgeCheck",
    name: "Trademark Registration",
    short: "Secure exclusive rights to your brand name, logo or slogan across India.",
    hero:
      "A registered trademark turns your brand into a legally protected asset. We handle the full journey, from a clearance search to securing your ®, so you can build with confidence.",
    overview:
      "A trademark is any word, logo, slogan, shape or combination that distinguishes your goods or services from everyone else. In India, trademarks are governed by the Trade Marks Act, 1999 and examined by the Office of the Controller General of Patents, Designs and Trade Marks (CGPDTM). Registration grants you the exclusive right to use the mark, the ability to take legal action against copycats, and a valuable intangible asset you can license or sell.",
    subServices: [
      "Trademark search and availability check",
      "Fresh trademark application (Form TM A)",
      "Logo and wordmark filing across all 45 classes",
      "Reply to examination report and objections",
      "Hearing representation before the Registrar",
      "Trademark renewal every 10 years",
      "Rectification and cancellation",
      "Assignment and licensing of marks",
    ],
    process: [
      ["Search and consultation", "We run a clearance search on the trademark registry and advise on the right class and the strength of your mark."],
      ["Filing the application", "We prepare and file the application with the correct class, specimen and applicant details. You can use the ™ symbol from this point."],
      ["Examination", "The Registry examines the mark and may raise objections under Sections 9 and 11. We draft and file a reasoned reply."],
      ["Publication in the Journal", "Once accepted, the mark is published for four months so third parties may oppose. We monitor and defend if needed."],
      ["Registration and ®", "If unopposed, the certificate is issued. Your mark is protected for 10 years and you can now use the ® symbol."],
    ],
    facts: [
      ["Governing law", "Trade Marks Act, 1999"],
      ["Classes", "45 (NICE classification)"],
      ["Validity", "10 years, renewable indefinitely"],
      ["Symbols", "™ on filing · ® after registration"],
    ],
    faqs: [
      ["What is the difference between the TM and R symbols?", "You can use the ™ symbol as soon as you file, or even on an unregistered mark, to signal a claim. The ® symbol may only be used once the trademark is officially registered. Using it before registration is an offence."],
      ["How long does trademark registration take in India?", "Allotment of the application number is immediate. If there are no objections or oppositions, registration typically completes in roughly 8 to 18 months, depending on the Registry workload."],
      ["What documents do I need?", "Identity and address proof of the applicant, the logo or wordmark, the business details, and for companies the incorporation proof. We share a simple checklist once we know your class."],
      ["Can I file in more than one class?", "Yes. If your brand spans goods and services in different classes, for example a clothing line and a cafe, you can file a single multiclass application or separate applications."],
    ],
  },
  {
    slug: "patent-registration",
    icon: "Lightbulb",
    name: "Patent Registration",
    short: "Protect your inventions and novel processes with a granted patent.",
    hero:
      "A patent gives you a 20 year monopoly over your invention. From a patentability search to specification drafting and prosecution, we guide founders and innovators every step of the way.",
    overview:
      "A patent is an exclusive right granted for an invention, a product or process that is new, involves an inventive step and is capable of industrial application. In India, patents are granted under the Patents Act, 1970. A granted patent lets you stop others from making, using or selling your invention for 20 years from the filing date, and can be a decisive moat for technology led businesses.",
    subServices: [
      "Patentability and prior art search",
      "Drafting of provisional and complete specification",
      "Filing with the Indian Patent Office",
      "Request for examination",
      "Reply to the First Examination Report",
      "Patent prosecution and hearings",
      "International filing guidance (PCT)",
      "Patent annuity and renewal tracking",
    ],
    process: [
      ["Invention disclosure and search", "You describe the invention and we run a prior art search to assess novelty and inventive step."],
      ["Drafting the specification", "We draft a provisional or complete specification with claims that define the scope of protection."],
      ["Filing", "The application is filed with the Patent Office along with the required forms, and the priority date is locked."],
      ["Publication and examination", "The application is published, usually after 18 months, and examined on request. We respond to the examination report."],
      ["Grant", "Once objections are cleared, the patent is granted and protected for 20 years from filing, subject to annual renewals."],
    ],
    facts: [
      ["Governing law", "Patents Act, 1970"],
      ["Term", "20 years from filing date"],
      ["Tests", "Novelty · inventive step · industrial use"],
      ["Filing types", "Provisional or complete specification"],
    ],
    faqs: [
      ["Should I file a provisional or complete specification?", "If your invention is still evolving, a provisional application secures an early priority date and gives you 12 months to file the complete specification. If the invention is fully developed, you can file complete directly."],
      ["What cannot be patented in India?", "Section 3 of the Patents Act excludes things like abstract theories, mere discoveries, business methods, mathematical methods and traditional knowledge, among others. We assess this during the search stage."],
      ["How long does a patent take?", "Patents take longer than trademarks, often two to four years, because of the publication and examination stages. Expedited examination is available in certain cases."],
    ],
  },
  {
    slug: "copyright-registration",
    icon: "FileText",
    name: "Copyright Registration",
    short: "Safeguard your original creative and literary work.",
    hero:
      "Copyright protects original expression: writing, music, art, software and film. Registration gives you a public record of ownership that is ready for court.",
    overview:
      "Copyright protects original literary, dramatic, musical and artistic works, as well as films, sound recordings and computer software, under the Copyright Act, 1957. Protection exists automatically the moment a work is created, but registration creates an official record that is strong evidence of ownership in court and makes enforcement far easier.",
    subServices: [
      "Copyright for literary and written works",
      "Copyright for artwork, logos and designs",
      "Copyright for music and sound recordings",
      "Copyright for films and audiovisual work",
      "Copyright for software and source code",
      "Reply to objections and discrepancy letters",
      "Assignment and licensing of copyright",
    ],
    process: [
      ["Identify the work", "We classify your work correctly as literary, artistic, musical, cinematograph or software, and prepare the application."],
      ["Filing", "The application is filed with the Copyright Office along with copies of the work and the prescribed fee."],
      ["Diary number and waiting period", "A diary number is issued. A mandatory 30 day window allows objections to be raised."],
      ["Examination", "If there are no objections, the examiner reviews the application and any discrepancies are addressed."],
      ["Registration", "The Registrar enters the work in the Register of Copyrights and issues the certificate."],
    ],
    facts: [
      ["Governing law", "Copyright Act, 1957"],
      ["Protection", "Automatic on creation · registration proves it"],
      ["Term (most works)", "Author's life plus 60 years"],
      ["Covers", "Text · art · music · film · software"],
    ],
    faqs: [
      ["Is copyright automatic, so why register?", "Yes, copyright exists the moment a work is fixed in a tangible form. But registration gives you a government issued certificate that serves as strong evidence of ownership, which is invaluable if you ever need to enforce your rights."],
      ["How long does copyright last?", "For most works it lasts for the author's lifetime plus 60 years. For films, sound recordings and photographs the term is generally 60 years from publication."],
      ["Can I copyright my logo?", "A logo with artistic elements can be protected by copyright, and is often also registered as a trademark. The two protections complement each other and we frequently advise filing both."],
    ],
  },
  {
    slug: "design-registration",
    icon: "PencilRuler",
    name: "Design Registration",
    short: "Protect the unique visual appearance of your products.",
    hero:
      "The shape, configuration, pattern or ornament that gives your product its distinctive look can be registered as an industrial design, keeping copycats off the shelf.",
    overview:
      "Design registration protects the aesthetic appearance of a product, its shape, configuration, pattern or ornamentation, under the Designs Act, 2000. It does not protect how something works, that is a patent. It protects how it looks. A registered design gives you the exclusive right to apply that design to your product and to stop imitators.",
    subServices: [
      "Design search and novelty assessment",
      "Filing of design application",
      "Classification under the Locarno system",
      "Reply to examination objections",
      "Renewal of registered designs",
      "Design infringement enforcement",
    ],
    process: [
      ["Novelty check", "We assess whether your design is new and original and not previously published anywhere."],
      ["Preparation", "Clear representations of the design from multiple views are prepared, with the correct Locarno class."],
      ["Filing", "The application is filed with the Design Wing of the Patent Office."],
      ["Examination", "The application is examined for novelty and compliance, and we respond to any objections."],
      ["Registration", "The design is registered and protected for 10 years, extendable by a further 5 years."],
    ],
    facts: [
      ["Governing law", "Designs Act, 2000"],
      ["Protects", "Appearance · shape · pattern · ornament"],
      ["Term", "10 years plus 5 year extension"],
      ["Requirement", "Must be new and original"],
    ],
    faqs: [
      ["What is the difference between a design and a patent?", "A patent protects how an invention works, its function. A design protects how a product looks, its visual appeal. Many products benefit from both."],
      ["Can I register a design that is already in the market?", "No. Novelty is essential. The design must not have been disclosed or published anywhere before filing, which is why we recommend filing before any public launch."],
    ],
  },
  {
    slug: "ip-litigation",
    icon: "Scale",
    name: "IP Litigation & Enforcement",
    short: "Expert support for infringement, opposition and enforcement.",
    hero:
      "When someone copies your brand or invention, swift action matters. We handle oppositions, infringement notices and enforcement so your rights stay yours.",
    overview:
      "Owning an IP right is only half the story. Enforcing it is what protects your business. Our enforcement practice covers trademark oppositions and rectifications, infringement and passing off matters, cease and desist notices, and coordination with counsel for proceedings before the Registry and the courts. We focus on practical, commercially sensible outcomes.",
    subServices: [
      "Trademark opposition and defence",
      "Rectification and cancellation actions",
      "Cease and desist and legal notices",
      "Infringement and passing off matters",
      "Counterfeit protection strategy",
      "IP watch and monitoring services",
      "Settlement and coexistence agreements",
    ],
    process: [
      ["Assessment", "We review your rights and the alleged infringement to map the strongest and most cost effective route."],
      ["Notice or opposition", "Where appropriate we issue a cease and desist notice or file an opposition within the statutory window."],
      ["Evidence and reply", "We build the evidence record, your usage, reputation and prior rights, and file the necessary submissions."],
      ["Hearing", "We represent or coordinate representation at hearings before the Registrar or relevant forum."],
      ["Resolution", "Most matters resolve through orders, settlements or coexistence agreements, and we keep you informed throughout."],
    ],
    facts: [
      ["Covers", "Opposition · rectification · infringement"],
      ["Opposition window", "4 months from Journal publication"],
      ["Remedies", "Injunction · damages · account of profits"],
      ["Approach", "Commercial and outcome focused"],
    ],
    faqs: [
      ["Someone is using a mark similar to mine, what can I do?", "If your mark is registered, you can act for infringement. Even unregistered marks can be protected through a passing off action if you have reputation. The usual first step is a cease and desist notice, which often resolves matters without litigation."],
      ["What is trademark opposition?", "After a mark is published in the Trade Marks Journal, anyone who believes it conflicts with their rights has four months to oppose its registration. We file and defend oppositions on both sides."],
    ],
  },
  {
    slug: "iso-certification",
    icon: "Award",
    name: "ISO Certification & Consultation",
    short: "Achieve internationally recognised quality standards.",
    hero:
      "ISO certification signals that your business runs on world class processes. We guide you from gap analysis to a successful audit and certificate.",
    overview:
      "ISO standards are internationally recognised frameworks for quality, environmental, information security and other management systems. Certification improves credibility with customers and partners, is often required to bid for tenders, and helps you run a tighter, more consistent operation. We provide full consultation, documentation, implementation and audit support, across the common standards.",
    subServices: [
      "ISO 9001 Quality Management",
      "ISO 14001 Environmental Management",
      "ISO 27001 Information Security",
      "ISO 45001 Occupational Health and Safety",
      "ISO 22000 Food Safety Management",
      "Gap analysis and documentation",
      "Internal audit and certification support",
    ],
    process: [
      ["Gap analysis", "We assess your current processes against the chosen ISO standard and identify what needs to change."],
      ["Documentation", "We help build the manuals, policies and procedures the standard requires."],
      ["Implementation", "Your team adopts the new processes and we support training and rollout."],
      ["Internal audit", "An internal audit catches gaps before the certification body arrives."],
      ["Certification audit", "An accredited certification body audits your system and, on success, issues the ISO certificate."],
    ],
    facts: [
      ["Common standards", "9001 · 14001 · 27001 · 45001 · 22000"],
      ["Benefit", "Credibility · tenders · better processes"],
      ["Validity", "Typically 3 years with surveillance audits"],
      ["Scope", "Full consultation and audit support"],
    ],
    faqs: [
      ["Which ISO standard does my business need?", "It depends on your goal: ISO 9001 for general quality, ISO 27001 for data security, ISO 22000 for food businesses, and so on. We help you pick the right one in the first consultation."],
      ["How long does ISO certification take?", "For most small and medium businesses, the journey from gap analysis to certificate takes a few weeks to a few months, depending on how mature your existing processes are."],
    ],
  },
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);

// ------------------------------------------------------------
// Why choose us
// ------------------------------------------------------------
export const whyChooseUs = [
  ["ShieldCheck", "12+ years of focused IP expertise", "We do not dabble in everything. Intellectual property is all we do, and we have done it for over a decade."],
  ["Users", "5,000+ brands protected", "From first time founders to established companies, thousands of businesses trust us with their most valuable asset, their brand."],
  ["Gauge", "98% success rate", "Careful searches, well prepared applications and timely replies mean the vast majority of our filings sail through."],
  ["MessageSquareText", "Clear guidance, free of jargon", "We explain every step in plain language so you always know what is happening and why."],
  ["Receipt", "Transparent pricing", "No hidden fees. You get a clear quote up front and know exactly what you are paying for."],
  ["Headset", "Support that stays with you", "Trademarks need watching, renewing and sometimes defending. We stay on your team long after the certificate arrives."],
];

// ------------------------------------------------------------
// Process (generic, home page)
// ------------------------------------------------------------
export const howItWorks = [
  ["Tell us about your brand", "Share your name, logo or invention. A quick consultation tells us the right protection and class."],
  ["We search and advise", "We run the registry search and give you an honest read on the strength of your application."],
  ["We file and prosecute", "We prepare and file the application, then handle examinations, objections and replies on your behalf."],
  ["You get protected", "We track your matter through to registration and keep you covered with renewals and watch services."],
];

// ------------------------------------------------------------
// Testimonials (kept from existing site, lightly edited)
// ------------------------------------------------------------
export const testimonials = [
  ["Amit Sharma", "Startup Founder", "TrademarkIndia helped us register our trademark smoothly and without delays. Their guidance and clear process made brand protection genuinely easy."],
  ["Rahul Verma", "Tech Entrepreneur", "Excellent support for our patent filing and documentation. The team explained every step and made sure our innovation was properly protected."],
  ["Priya Mehta", "Content Creator", "We got our copyright registered quickly and without any hassle. TrademarkIndia handled everything professionally from start to finish."],
  ["Sanjay Patel", "Business Owner", "TrademarkIndia guided us through ISO certification with a smooth and transparent process. It genuinely improved our credibility with clients."],
];

// ------------------------------------------------------------
// Team (placeholders — replace with real people/photos)
// ------------------------------------------------------------
export const team = [
  ["Founder & Principal Consultant", "Leads the TrademarkIndia.co IP practice with over a decade of trademark and patent prosecution experience.", "FP"],
  ["Senior Trademark Attorney", "Handles complex examinations, oppositions and multiclass portfolios.", "ST"],
  ["Patent Specialist", "Drafts specifications and manages prosecution for technology led inventions.", "PS"],
  ["Client Success Lead", "Your single point of contact, keeping every matter on track and on time.", "CS"],
];

export const calendlyText = "Book a free consultation";
