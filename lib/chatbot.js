// ============================================================
// RMark on-site assistant — client-side knowledge base.
// Simple keyword/intent matching. Unmatched queries hand off
// to WhatsApp. No backend, no recurring cost.
// ============================================================

export const greeting =
  "Hi! I'm RMark's brand-protection assistant. Ask me about trademarks, patents, copyright, timelines, documents or pricing — or tap a question below.";

export const suggestions = [
  "How does trademark registration work?",
  "How long does it take?",
  "What documents do I need?",
  "How much does it cost?",
  "Difference between ™ and ®?",
  "Talk to a human",
];

// Each entry: intents (keywords, any match counts), an answer, and optional follow-up chips.
export const knowledgeBase = [
  {
    intents: ["trademark process", "how does trademark", "register a trademark", "trademark registration", "register my brand", "register brand", "register logo"],
    answer:
      "Trademark registration with RMark has five stages:\n1) Search & consultation — we check the registry and pick the right class.\n2) Filing (Form TM-A) — you can use ™ from here.\n3) Examination — we reply to any objections.\n4) Publication in the Trade Marks Journal (4-month opposition window).\n5) Registration — you receive the certificate and can use ®.",
    chips: ["How long does it take?", "What documents do I need?", "How much does it cost?"],
  },
  {
    intents: ["how long", "timeline", "time take", "duration", "how much time", "how many days", "how many months"],
    answer:
      "Timelines depend on the right:\n• Trademark: the application number is issued immediately; full registration usually takes about 8–18 months if there are no objections or oppositions.\n• Patent: typically 2–4 years (publication + examination).\n• Copyright: a few months, with a mandatory 30-day objection window.\n• Design: a few months.\nWe keep you updated at every stage.",
    chips: ["What documents do I need?", "How much does it cost?", "Talk to a human"],
  },
  {
    intents: ["document", "documents", "paperwork", "what do i need", "requirements", "kyc"],
    answer:
      "For most trademark filings we need:\n• Identity & address proof of the applicant\n• Your logo / wordmark (image file)\n• Business details (and incorporation proof for companies)\n• The goods/services you offer (to pick the class)\nWe send a simple, tailored checklist once we know your matter. Patents and designs need a description or drawings of the work.",
    chips: ["How does trademark registration work?", "How much does it cost?"],
  },
  {
    intents: ["cost", "price", "pricing", "fee", "fees", "charge", "how much", "quote", "budget"],
    answer:
      "Our pricing is transparent and depends on the service, the number of classes and whether you qualify for the government's reduced fee (individuals, startups and MSMEs do). There are no hidden charges — we share a clear, itemised quote up front. The fastest way to get an exact figure is a quick chat with our team on WhatsApp.",
    chips: ["Talk to a human", "How does trademark registration work?"],
  },
  {
    intents: ["tm and r", "tm vs r", "™ and ®", "difference between tm", "symbol", "tm symbol", "r symbol", "registered symbol"],
    answer:
      "You can use ™ as soon as you file an application (or even on an unregistered mark) to show you're claiming it. The ® symbol may only be used once the trademark is officially registered — using ® before registration is an offence under the Trade Marks Act.",
    chips: ["How does trademark registration work?", "How long does it take?"],
  },
  {
    intents: ["patent", "invention", "patent registration", "inventor"],
    answer:
      "A patent protects a new invention — a product or process that is novel, involves an inventive step and is industrially useful — for 20 years from filing, under the Patents Act, 1970. We handle prior-art search, drafting the specification, filing, examination (FER replies) and grant.",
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
      "Design registration protects the visual appearance of a product — its shape, pattern or ornamentation — under the Designs Act, 2000, for 10 years (extendable by 5). The design must be new and not previously published, so file before any public launch.",
    chips: ["How long does it take?", "Talk to a human"],
  },
  {
    intents: ["iso", "certification", "iso 9001", "iso 27001", "quality"],
    answer:
      "We provide end-to-end ISO certification consultation — ISO 9001 (quality), 14001 (environment), 27001 (information security), 45001 (safety), 22000 (food safety) and more. The journey runs from gap analysis to documentation to a successful certification audit.",
    chips: ["How much does it cost?", "Talk to a human"],
  },
  {
    intents: ["opposition", "infringement", "copied", "litigation", "someone using", "passing off", "enforce", "fake"],
    answer:
      "If someone is copying your brand or invention, we can act. For registered marks we pursue infringement; even unregistered marks with reputation can be defended through passing-off. We file and defend trademark oppositions, issue cease-and-desist notices and coordinate enforcement. The usual first step is a notice, which often resolves things without court.",
    chips: ["Talk to a human", "How does trademark registration work?"],
  },
  {
    intents: ["class", "classes", "which class", "nice classification"],
    answer:
      "Trademarks are filed under 45 classes (the NICE classification) — classes 1–34 cover goods and 35–45 cover services. Your brand should be registered in the class that matches what you sell. If you span several categories, you can file a multi-class application. We pick the right class for you during the search.",
    chips: ["How does trademark registration work?", "How much does it cost?"],
  },
  {
    intents: ["renew", "renewal", "validity", "expire", "how long valid"],
    answer:
      "A registered trademark is valid for 10 years and can be renewed indefinitely in 10-year blocks. Designs last 10 years (extendable by 5). We track your renewal dates and remind you well in advance so protection never lapses.",
    chips: ["How does trademark registration work?", "Talk to a human"],
  },
  {
    intents: ["location", "address", "office", "where are you", "city", "aurangabad", "sambhajinagar"],
    answer:
      "RMark is based at A-15, PTC (Prozone Trade Centre), Prozone Mall, Chikhalthana, Ch. Sambhajinagar (Aurangabad) 431001, Maharashtra. We serve clients across all of India. Office hours are Mon–Sat, 10 AM – 7 PM.",
    chips: ["Talk to a human"],
  },
  {
    intents: ["contact", "phone", "email", "call", "reach you", "number"],
    answer:
      "You can reach RMark at +91 80807 22422 or info@rmark.in. The quickest way to get answers is to tap the WhatsApp button below and message us directly.",
    chips: ["Talk to a human"],
  },
];

export const fallback =
  "That's a great question — let me connect you to a human expert who can give you an exact answer. Tap below to chat with the RMark team on WhatsApp.";

// Returns { answer, chips } for a given user message.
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
        // partial: count shared keywords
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
