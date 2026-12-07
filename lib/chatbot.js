// ============================================================
// TrademarkIndia on-site assistant — client-side knowledge base.
// Simple keyword and intent matching. Unmatched queries hand off
// to WhatsApp. No backend, no recurring cost.
// Visible copy is free of hyphens and dashes.
// ============================================================

export const greeting =
  "Hi! I am TrademarkIndia's brand protection assistant. Ask me about trademarks, patents, copyright, timelines, documents or pricing, or tap a question below.";

export const suggestions = [
  "How does trademark registration work?",
  "How long does it take?",
  "What documents do I need?",
  "How much does it cost?",
  "Difference between TM and R?",
  "Talk to a human",
];

// Each entry: intents (keywords, any match counts), an answer, and optional follow up chips.
export const knowledgeBase = [
  {
    intents: ["trademark process", "how does trademark", "register a trademark", "trademark registration", "register my brand", "register brand", "register logo"],
    answer:
      "Trademark registration with TrademarkIndia has five stages:\n1) Search and consultation. We check the registry and pick the right class.\n2) Filing. You can use the TM symbol from here.\n3) Examination. We reply to any objections.\n4) Publication in the Trade Marks Journal, a four month opposition window.\n5) Registration. You receive the certificate and can use the R symbol.",
    chips: ["How long does it take?", "What documents do I need?", "How much does it cost?"],
  },
  {
    intents: ["how long", "timeline", "time take", "duration", "how much time", "how many days", "how many months"],
    answer:
      "Timelines depend on the right:\n• Trademark: the application number is issued immediately, and full registration usually takes about 8 to 18 months if there are no objections or oppositions.\n• Patent: typically two to four years.\n• Copyright: a few months, with a mandatory 30 day objection window.\n• Design: a few months.\nWe keep you updated at every stage.",
    chips: ["What documents do I need?", "How much does it cost?", "Talk to a human"],
  },
  {
    intents: ["document", "documents", "paperwork", "what do i need", "requirements", "kyc"],
    answer:
      "For most trademark filings we need:\n• Identity and address proof of the applicant\n• Your logo or wordmark as an image file\n• Business details, and incorporation proof for companies\n• The goods or services you offer, to pick the class\nWe send a simple checklist once we know your matter. Patents and designs need a description or drawings of the work.",
    chips: ["How does trademark registration work?", "How much does it cost?"],
  },
  {
    intents: ["cost", "price", "pricing", "fee", "fees", "charge", "how much", "quote", "budget"],
    answer:
      "Our pricing is transparent and depends on the service, the number of classes and whether you qualify for the government's reduced fee, which individuals, startups and MSMEs do. There are no hidden charges. We share a clear, itemised quote up front. The fastest way to get an exact figure is a quick chat with our team on WhatsApp.",
    chips: ["Talk to a human", "How does trademark registration work?"],
  },
  {
    intents: ["tm and r", "tm vs r", "difference between tm", "symbol", "tm symbol", "r symbol", "registered symbol"],
    answer:
      "You can use the TM symbol as soon as you file an application, or even on an unregistered mark, to show you are claiming it. The R symbol may only be used once the trademark is officially registered. Using it before registration is an offence under the Trade Marks Act.",
    chips: ["How does trademark registration work?", "How long does it take?"],
  },
  {
    intents: ["patent", "invention", "patent registration", "inventor"],
    answer:
      "A patent protects a new invention, a product or process that is novel, involves an inventive step and is industrially useful, for 20 years from filing under the Patents Act, 1970. We handle the prior art search, drafting the specification, filing, examination replies and grant.",
    chips: ["How long does it take?", "Talk to a human"],
  },
  {
    intents: ["copyright", "creative work", "music", "software copyright", "book", "content copyright"],
    answer:
      "Copyright protects original literary, artistic, musical and software works under the Copyright Act, 1957. It exists automatically on creation, but registration gives you a government certificate that is strong proof of ownership in court. For most works it lasts the author's life plus 60 years.",
    chips: ["What documents do I need?", "Talk to a human"],
  },
  {
    intents: ["design registration", "industrial design", "product design", "shape", "appearance"],
    answer:
      "Design registration protects the visual appearance of a product, its shape, pattern or ornamentation, under the Designs Act, 2000, for 10 years and extendable by 5. The design must be new and not previously published, so file before any public launch.",
    chips: ["How long does it take?", "Talk to a human"],
  },
  {
    intents: ["iso", "certification", "iso 9001", "iso 27001", "quality"],
    answer:
      "We provide full ISO certification consultation: ISO 9001 for quality, 14001 for environment, 27001 for information security, 45001 for safety, 22000 for food safety and more. The journey runs from gap analysis to documentation to a successful certification audit.",
    chips: ["How much does it cost?", "Talk to a human"],
  },
  {
    intents: ["opposition", "infringement", "copied", "litigation", "someone using", "passing off", "enforce", "fake"],
    answer:
      "If someone is copying your brand or invention, we can act. For registered marks we pursue infringement, and even unregistered marks with reputation can be defended through passing off. We file and defend trademark oppositions, issue cease and desist notices and coordinate enforcement. The usual first step is a notice, which often resolves things without court.",
    chips: ["Talk to a human", "How does trademark registration work?"],
  },
  {
    intents: ["class", "classes", "which class", "nice classification"],
    answer:
      "Trademarks are filed under 45 classes, the NICE classification. Classes 1 to 34 cover goods and 35 to 45 cover services. Your brand should be registered in the class that matches what you sell. If you span several categories, you can file a single multiclass application. We pick the right class for you during the search.",
    chips: ["How does trademark registration work?", "How much does it cost?"],
  },
  {
    intents: ["renew", "renewal", "validity", "expire", "how long valid"],
    answer:
      "A registered trademark is valid for 10 years and can be renewed indefinitely in blocks of 10 years. Designs last 10 years and are extendable by 5. We track your renewal dates and remind you well in advance so protection never lapses.",
    chips: ["How does trademark registration work?", "Talk to a human"],
  },
  {
    intents: ["location", "address", "office", "where are you", "city", "aurangabad", "sambhajinagar"],
    answer:
      "TrademarkIndia is headquartered at Bungalow No. 6, CIDCO Officers Society, Town Centre, Chhatrapati Sambhajinagar, Maharashtra 431001. We also support clients in Mumbai, Pune, Nagpur, Delhi and Chennai, and serve clients across all of India. Office hours are Mon to Sat, 10 AM to 7 PM.",
    chips: ["Talk to a human"],
  },
  {
    intents: ["contact", "phone", "email", "call", "reach you", "number"],
    answer:
      "You can reach TrademarkIndia at +91 93719 37169 or info@trademarkindia.co. The quickest way to get answers is to tap the WhatsApp button below and message us directly.",
    chips: ["Talk to a human"],
  },
];

export const fallback =
  "That is a great question. Let me connect you to a human expert who can give you an exact answer. Tap below to chat with the TrademarkIndia team on WhatsApp.";

// Returns { answer, chips, handoff } for a given user message.
export function getResponse(message) {
  const text = (message || "").toLowerCase().trim();
  if (!text) return { answer: fallback, chips: [], handoff: true };

  let best = null;
  let bestScore = 0;
  for (const entry of knowledgeBase) {
    let score = 0;
    for (const intent of entry.intents) {
      if (text.includes(intent)) {
        score = Math.max(score, intent.split(" ").length * 2);
      } else {
        const words = intent.split(" ");
        const hits = words.filter((w) => w.length > 3 && text.includes(w)).length;
        if (hits) score = Math.max(score, hits);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 1) {
    return { answer: best.answer, chips: best.chips || [], handoff: false };
  }
  return { answer: fallback, chips: [], handoff: true };
}
