import { HomeLink } from "@/components/i18n/home-link";
import { Tx } from "@/components/i18n/tx";
import Link from "next/link";
import { LuHeart, LuWifiOff } from "react-icons/lu";

import { homePath, LANGUAGES } from "@/lib/i18n/languages";
import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";

import { Logo } from "./logo";

const columns: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#languages", label: "Languages" },
      ...(cloudEnabled
        ? [{ href: "/pricing", label: "Pricing" }, { href: "/account", label: "Tenzy Cloud account" }]
        : []),
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/guides", label: "Guides" },
      { href: "/guides/pg-management", label: "How to run a PG" },
      { href: "/guides/tenant-police-verification", label: "Tenant police verification" },
      { href: "/guides/rent-agreement", label: "Rent agreement basics" },
      { href: "/guides/farmhouse-rental-bookkeeping", label: "Farmhouse rental bookkeeping" },
      { href: "/guides/rent-reminder-messages", label: "Rent reminder messages" },
      { href: "/pg-management-software", label: "PG and hostel app checklist" },
      { href: "/farmhouse-rental-app", label: "Farmhouse rental app" },
      { href: "/tools/rent-receipt", label: "Rent receipt generator" },
      { href: "/tools/electricity-bill-split", label: "Electricity bill split" },
    ],
  },
  {
    title: "Your data",
    links: [
      { href: "/#privacy", label: "How we protect it" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      ...(cloudEnabled ? [{ href: "/refund-policy", label: "Refunds and cancellation" }] : []),
      { href: "/delete-my-data", label: "Delete my data" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "Questions and answers" },
      { href: "/about", label: "About Tenzy" },
      { href: "/contact", label: "Contact us" },
      { href: `mailto:${site.supportEmail}`, label: site.supportEmail, external: true },
      { href: `mailto:${site.grievanceEmail}`, label: "Grievance officer", external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo height={30} />
            <p>
              <Tx s={site.tagline} /> <Tx s="The rental manager made for Indian owners of hostels, PGs, flats and shops." />
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h4><Tx s={c.title} /></h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>{l.external ? <a href={l.href}><Tx s={l.label} /></a> : <HomeLink href={l.href}><Tx s={l.label} /></HomeLink>}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <nav className="footer-languages" aria-label="Languages">
          {LANGUAGES.map((l) => (
            // A plain link, not HomeLink: "English" must lead to "/" even from another language's page.
            <Link key={l.code} href={homePath(l.code)} lang={`${l.code}-IN`} hrefLang={`${l.code}-IN`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="footer-bottom">
          <span>© 2026 {site.name}. <Tx s="All rights reserved." /></span>
          <span>
            <LuWifiOff aria-hidden /> <Tx s="Works offline" /> · <Tx s="Made with" /> <LuHeart aria-hidden /> <Tx s="in India" />
          </span>
        </div>
      </div>
    </footer>
  );
}
