// Guides and free tools: one list feeds the index pages, the sitemap, llms.txt and the footer.
export type ContentPage = {
  href: string;
  title: string;
  description: string;
  /** The date the content last really changed (used for sitemap lastmod and dateModified). */
  updated: string;
  kind: "guide" | "tool";
  readMinutes?: number;
};

export const TOOLS: ContentPage[] = [
  {
    href: "/tools/rent-receipt",
    title: "Rent receipt generator for HRA",
    description: "Make monthly rent receipts for HRA claims in a minute. Prints to PDF, works on your phone, nothing is uploaded.",
    updated: "2026-11-26",
    kind: "tool",
  },
  {
    href: "/tools/electricity-bill-split",
    title: "Electricity bill split calculator",
    description: "Split a sub-meter or room electricity bill fairly between roommates, by units used and days stayed.",
    updated: "2026-11-26",
    kind: "tool",
  },
];

export const GUIDES: ContentPage[] = [
  {
    href: "/guides/pg-management",
    title: "How to run a PG or hostel: a practical guide for owners",
    description: "Rooms and beds, rent collection, deposits, rules, electricity and records: how organised PG owners run things.",
    updated: "2026-11-26",
    kind: "guide",
    readMinutes: 7,
  },
  {
    href: "/guides/tenant-police-verification",
    title: "Tenant police verification in India: what owners need to know",
    description: "Why verification matters, what documents to collect, how the process usually works and how to keep records.",
    updated: "2026-11-26",
    kind: "guide",
    readMinutes: 5,
  },
  {
    href: "/guides/rent-agreement",
    title: "Rent agreement basics: 11-month agreements, stamp duty and deposits",
    description: "Why most agreements run for 11 months, when registration is needed, what to include and deposit norms.",
    updated: "2026-11-26",
    kind: "guide",
    readMinutes: 6,
  },
];
