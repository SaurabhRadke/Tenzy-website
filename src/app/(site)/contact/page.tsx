import type { Metadata } from "next";
import Link from "next/link";
import { LuCreditCard, LuLifeBuoy, LuMail, LuScale, LuTrash2 } from "react-icons/lu";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-parts";
import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";
import { pageMetadata, pageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/contact",
  title: "Contact Tenzy: support, billing and grievance officer",
  description: `Get help with ${site.name}: app support, billing questions, privacy requests and the grievance officer. Email us and we reply within 2 working days.`,
});

const CARDS = [
  { icon: LuMail, title: "Help with the app", text: "Questions, bugs, ideas. We reply within 2 working days.", href: `mailto:${site.supportEmail}`, label: site.supportEmail },
  ...(cloudEnabled ? [{ icon: LuCreditCard, title: "Billing and Tenzy Cloud", text: "Payments, receipts, refunds and founding membership.", href: `mailto:${site.billingEmail}`, label: site.billingEmail }] : []),
  { icon: LuScale, title: "Grievance officer", text: `${site.grievanceOfficer}. Complaints under India's DPDP Act are answered within 30 days.`, href: `mailto:${site.grievanceEmail}`, label: site.grievanceEmail },
  { icon: LuTrash2, title: "Delete my data", text: "Remove anything you shared with us, with or without the app.", href: "/delete-my-data", label: "Open the form" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "ContactPage", path: "/contact", name: "Contact Tenzy", description: "Get help with Tenzy: app support, billing questions, privacy requests and the grievance officer." })} />
      <PageHero
        icon={LuLifeBuoy}
        title={
          <>
            We&apos;re here <span className="soft-text">to help.</span>
          </>
        }
        lede="Write to us in English or Hindi, with your feedback or questions. Never send your tenants' details."
      />
      <div className="container paths">
        {CARDS.map((c) => (
          <section key={c.title} className="path-card">
            <span className="tile-icon accent">
              <c.icon aria-hidden />
            </span>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            {c.href.startsWith("/") ? (
              <Link href={c.href} className="link">
                {c.label}
              </Link>
            ) : (
              <a href={c.href} className="link">
                {c.label}
              </a>
            )}
          </section>
        ))}
      </div>
      <p className="container muted" style={{ paddingBottom: 80 }}>
        {site.legalEntity}
      </p>
    </>
  );
}
