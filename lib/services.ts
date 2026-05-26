export type Service = {
  slug: string;
  title: string;
  titleFr: string;
  description: string;
  price: string;
  delivery: string;
  stripe: string;
  category:
    | "Micro AI"
    | "Maison"
    | "Annie"
    | "Packs Signature"
    | "PME Custom"
    | "Support";
};

export const services: Service[] = [
  // ─────────── MICRO AI (7 services autonomes $19-95) ───────────
  {
    slug: "quick-translation",
    title: "Quick Translation",
    titleFr: "Traduction rapide",
    description: "Up to 1000 words, 30+ languages, native EN/FR review. Delivered fast.",
    price: "$19",
    delivery: "1 hour",
    stripe: "https://buy.stripe.com/eVqcN74JAf9wbTJavxeAg0O",
    category: "Micro AI"
  },
  {
    slug: "document-summary",
    title: "Document Summary",
    titleFr: "Résumé de document",
    description: "Sharp structured summary from messy documents.",
    price: "$19",
    delivery: "1 hour",
    stripe: "https://buy.stripe.com/14A4gB7VM1iGcXN9rteAg0N",
    category: "Micro AI"
  },
  {
    slug: "resume-pro",
    title: "Resume / CV Pro",
    titleFr: "CV professionnel",
    description: "Polished ATS-friendly CV, built from scratch.",
    price: "$29",
    delivery: "3 hours",
    stripe: "https://buy.stripe.com/14AfZj5NEe5s5vleLNeAg0P",
    category: "Micro AI"
  },
  {
    slug: "article-writing-seo-ready",
    title: "SEO Article",
    titleFr: "Article SEO",
    description: "SEO-ready article, structured and ready to publish.",
    price: "$29",
    delivery: "2 days",
    stripe: "https://buy.stripe.com/eVqcN7foebXkcXNdHJeAg0S",
    category: "Micro AI"
  },
  {
    slug: "cold-email-sequence",
    title: "Cold Email Sequence",
    titleFr: "Séquence cold email",
    description: "5 short emails with clear asks and subject variants.",
    price: "$49",
    delivery: "12 hours",
    stripe: "https://buy.stripe.com/6oU6oJ8ZQ6D02j95bdeAg0R",
    category: "Micro AI"
  },
  {
    slug: "csv-cleanup",
    title: "CSV Cleanup",
    titleFr: "Nettoyage CSV",
    description: "Messy CSV or spreadsheet cleaned with a change report.",
    price: "$19",
    delivery: "1 hour",
    stripe: "https://buy.stripe.com/5kQ00l0tk1iGaPFdHJeAg0Q",
    category: "Micro AI"
  },
  {
    slug: "ai-email-auto-sorter",
    title: "AI Email Auto-Sorter",
    titleFr: "Tri d'emails AI",
    description: "Custom Python script that sorts emails by your rules. Code-to-keep.",
    price: "$95",
    delivery: "3–7 days",
    stripe: "https://buy.stripe.com/8x23cxfoegdAg9ZcDFeAg0T",
    category: "Micro AI"
  },

  // ─────────── MAISON (particuliers QC) ───────────
  {
    slug: "audit-abonnements-domestique",
    title: "Audit Abonnements",
    titleFr: "Audit Abonnements",
    description: "Revue complète de tes abos récurrents · rapport actionnable.",
    price: "$80",
    delivery: "48h",
    stripe: "https://buy.stripe.com/4gMaEZ2BsgdA0b16fheAg0v",
    category: "Maison"
  },
  {
    slug: "tri-emails-domestique",
    title: "Tri Emails Auto",
    titleFr: "Tri Emails Auto",
    description: "Setup tri automatique de ta boîte Gmail. Code-to-keep.",
    price: "$120",
    delivery: "5j setup",
    stripe: "https://buy.stripe.com/eVq9AV2BsbXkcXN9rteAg0w",
    category: "Maison"
  },
  {
    slug: "renouvellements-domestique",
    title: "Renouvellements Gouv",
    titleFr: "Renouvellements Gouv",
    description: "Système de rappels pour permis, passeport, RAMQ, immat.",
    price: "$60",
    delivery: "48h",
    stripe: "https://buy.stripe.com/dRm6oJ1xod1o8HxcDFeAg0x",
    category: "Maison"
  },
  {
    slug: "tracker-factures-domestique",
    title: "Tracker Factures",
    titleFr: "Tracker Factures",
    description: "Capture auto des factures dans Gmail vers tableur clair.",
    price: "$100",
    delivery: "5j",
    stripe: "https://buy.stripe.com/9B67sNfoe4uS2j9gTVeAg0y",
    category: "Maison"
  },
  {
    slug: "bundle-domestique",
    title: "Bundle Domestique ★",
    titleFr: "Bundle Domestique ★",
    description: "Tous les services Maison réunis. Setup complet + maintenance.",
    price: "$350",
    delivery: "7j",
    stripe: "https://buy.stripe.com/4gM4gBa3U5yW5vlavxeAg0z",
    category: "Maison"
  },
  {
    slug: "bundle-domestique-maintenance",
    title: "Bundle Maintenance",
    titleFr: "Bundle Maintenance",
    description: "Maintenance mensuelle du Bundle Domestique.",
    price: "$39/mo",
    delivery: "Ongoing",
    stripe: "https://buy.stripe.com/8x2cN75NEd1o5vlgTVeAg0X",
    category: "Maison"
  },

  // ─────────── ANNIE (Audits AI) ───────────
  {
    slug: "audit-annie-freelance",
    title: "Audit Annie Freelance",
    titleFr: "Audit Annie Freelance",
    description: "Diagnostic AI personnalisé pour ta pratique freelance.",
    price: "$149",
    delivery: "48h",
    stripe: "https://buy.stripe.com/aFa00la3Ud1o3ndavxeAg0E",
    category: "Annie"
  },
  {
    slug: "audit-annie-pme",
    title: "Audit Annie PME",
    titleFr: "Audit Annie PME",
    description: "Diagnostic AI pour PME · automations possibles, pertes de temps.",
    price: "$199",
    delivery: "48h",
    stripe: "https://buy.stripe.com/14A9AVekae5saPF479eAg0I",
    category: "Annie"
  },
  {
    slug: "audit-annie-ahat4pat",
    title: "Audit Annie AHat4Pat",
    titleFr: "Audit Annie AHat4Pat",
    description: "Audit AI signature AHat4Pat Automations.",
    price: "$199",
    delivery: "48h",
    stripe: "https://buy.stripe.com/8x24gBcc2gdAe1RfPReAg0o",
    category: "Annie"
  },
  {
    slug: "annie-audit-english",
    title: "Annie Audit (English)",
    titleFr: "Annie Audit (English)",
    description: "AI diagnostic audit · English version.",
    price: "$199",
    delivery: "48h",
    stripe: "https://buy.stripe.com/cNi6oJ7VM6D0e1RfPReAg0q",
    category: "Annie"
  },

  // ─────────── PACKS SIGNATURE (FR + EN) ───────────
  {
    slug: "tremplin",
    title: "Springboard / Tremplin",
    titleFr: "Tremplin",
    description: "Premier pack signature · entrée transformation AI.",
    price: "$500",
    delivery: "7j",
    stripe: "https://buy.stripe.com/6oU28tfoe2mK8Hx1Z1eAg0a",
    category: "Packs Signature"
  },
  {
    slug: "elan",
    title: "Momentum / Élan",
    titleFr: "Élan",
    description: "Pack signature niveau 2 · 2-3 automations connectées.",
    price: "$950",
    delivery: "10j",
    stripe: "https://buy.stripe.com/8x214pekabXk4rhgTVeAg0b",
    category: "Packs Signature"
  },
  {
    slug: "trajectoire",
    title: "Trajectory / Trajectoire",
    titleFr: "Trajectoire",
    description: "Pack signature niveau 3 · système complet AI multi-pièces.",
    price: "$1900",
    delivery: "14j",
    stripe: "https://buy.stripe.com/fZucN7eka7H46zp1Z1eAg0c",
    category: "Packs Signature"
  },
  {
    slug: "sommet-signature",
    title: "Summit / Sommet",
    titleFr: "Sommet",
    description: "Pack signature complet · transformation AI entreprise.",
    price: "$3500",
    delivery: "21j",
    stripe: "https://buy.stripe.com/5kQ7sNeka4uSe1R7jleAg0d",
    category: "Packs Signature"
  },
  {
    slug: "sommet-premium",
    title: "Sommet Premium",
    titleFr: "Sommet Premium",
    description: "Pack signature premium · transformation complète avec Patrick.",
    price: "$5500",
    delivery: "30j",
    stripe: "https://buy.stripe.com/fZu28t2Bs3qO3nd7jleAg0M",
    category: "Packs Signature"
  },

  // ─────────── PME CUSTOM ───────────
  {
    slug: "diagnostic-crm-readiness",
    title: "Diagnostic CRM-readiness",
    titleFr: "Diagnostic CRM-readiness",
    description: "Évaluation de la maturité CRM de ta PME.",
    price: "$499",
    delivery: "5j",
    stripe: "https://buy.stripe.com/28E00l3Fw0eC3ndeLNeAg0J",
    category: "PME Custom"
  },
  {
    slug: "migration-assistance",
    title: "Migration Assistance",
    titleFr: "Migration Assistance",
    description: "Aide à la migration d'un outil ou système.",
    price: "$199",
    delivery: "3-5j",
    stripe: "https://buy.stripe.com/aFa00l1xo7H4bTJfPReAg0D",
    category: "PME Custom"
  },
  {
    slug: "migration-assistance-pme",
    title: "Migration Assistance PME",
    titleFr: "Migration Assistance PME",
    description: "Migration complète de stack PME · accompagnement Patrick.",
    price: "$999",
    delivery: "10j",
    stripe: "https://buy.stripe.com/8x2dRbeka7H44rh479eAg0L",
    category: "PME Custom"
  },
  {
    slug: "freelance-pro",
    title: "Freelance Pro",
    titleFr: "Freelance Pro",
    description: "Setup système complet pour freelance professionnel.",
    price: "$2250",
    delivery: "14j",
    stripe: "https://buy.stripe.com/14A9AV6RIbXk8Hx335eAg0H",
    category: "PME Custom"
  },
  {
    slug: "suite-pme-entry",
    title: "Suite PME — Entry",
    titleFr: "Suite PME — Entry",
    description: "Suite d'automations entry-level pour PME.",
    price: "$1500",
    delivery: "10j",
    stripe: "https://buy.stripe.com/fZu6oJfoeaTg8HxbzBeAg0A",
    category: "PME Custom"
  },
  {
    slug: "suite-pme-maintenance",
    title: "Suite PME — Maintenance",
    titleFr: "Suite PME — Maintenance",
    description: "Maintenance mensuelle Suite PME · hosting + tokens + support.",
    price: "$99/mo",
    delivery: "Ongoing",
    stripe: "https://buy.stripe.com/3cI9AV3FwaTgg9ZfPReAg0W",
    category: "PME Custom"
  },
  {
    slug: "pack-sommet-ahat4pat",
    title: "Pack Sommet AHat4Pat",
    titleFr: "Pack Sommet AHat4Pat",
    description: "Pack signature AHat4Pat Automations.",
    price: "$2500",
    delivery: "21j",
    stripe: "https://buy.stripe.com/14A6oJdg61iGg9ZgTVeAg0U",
    category: "PME Custom"
  },
  {
    slug: "freelance-automation-kit",
    title: "Freelance Automation Kit",
    titleFr: "Freelance Automation Kit",
    description: "Gagne 15h/semaine · kit d'automations pour freelancers.",
    price: "$497",
    delivery: "7j",
    stripe: "https://buy.stripe.com/28E9AVcc22mK9LBdHJeAg0Y",
    category: "PME Custom"
  },

  // ─────────── SUPPORT & EXTRAS ───────────
  {
    slug: "support-prioritaire",
    title: "Support Prioritaire",
    titleFr: "Support Prioritaire",
    description: "Accès Telegram/email prioritaire · réponse <24h.",
    price: "$19/mo",
    delivery: "Continu",
    stripe: "https://buy.stripe.com/6oU00la3U5yW1f51Z1eAg0C",
    category: "Support"
  },
  {
    slug: "audit-prioritaire-24h",
    title: "Audit Prioritaire 24h",
    titleFr: "Audit Prioritaire 24h",
    description: "Audit express livré en 24h.",
    price: "$49",
    delivery: "24h",
    stripe: "https://buy.stripe.com/3cI4gB7VM1iGf5V9rteAg0B",
    category: "Support"
  }
];
