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
    description: "Make monthly rent receipts for HRA claims in a minute. Add rent details and print to PDF. Works on your phone and nothing is uploaded.",
    updated: "2026-11-26",
    kind: "tool",
  },
  {
    href: "/tools/electricity-bill-split",
    title: "Electricity bill split calculator",
    description: "Split a sub-meter or room electricity bill fairly between roommates and tenants, by units used and days stayed. Free, nothing is uploaded.",
    updated: "2026-11-26",
    kind: "tool",
  },
];

export const GUIDES: ContentPage[] = [
  {
    href: "/guides/pg-management",
    title: "How to run a PG or hostel: a practical guide for owners",
    description: "How organised PG owners run things: rooms and beds, rent and deposits, collecting rent on time, sharing electricity costs and keeping records.",
    updated: "2026-12-06",
    kind: "guide",
    readMinutes: 7,
  },
  {
    href: "/guides/tenant-police-verification",
    title: "Tenant police verification in India: what owners need to know",
    description: "Why tenant police verification matters in India, what documents to collect, how the process usually works and how to keep records.",
    updated: "2026-12-06",
    kind: "guide",
    readMinutes: 5,
  },
  {
    href: "/guides/rent-agreement",
    title: "Rent agreement basics: 11-month agreements, stamp duty and deposits",
    description: "Why most rent agreements run for 11 months, when registration is needed, what stamp duty means, what to include and deposit norms.",
    updated: "2026-12-06",
    kind: "guide",
    readMinutes: 6,
  },
  {
    href: "/guides/farmhouse-rental-bookkeeping",
    title: "Farmhouse and villa rental bookkeeping: bookings, advances, deposits and expenses",
    description: "How to keep farmhouse and villa rentals in order: bookings, advances, security deposits, cleaning and caretaker costs, and your monthly profit.",
    updated: "2026-12-06",
    kind: "guide",
    readMinutes: 8,
  },
  {
    href: "/guides/rent-reminder-messages",
    title: "Rent reminder messages for WhatsApp: 6 templates for polite follow-ups",
    description: "Six ready-to-send WhatsApp rent reminder messages for owners, in English and Hindi: before the due date, on the day, part payments and overdue rent.",
    updated: "2026-12-06",
    kind: "guide",
    readMinutes: 4,
  },
];
