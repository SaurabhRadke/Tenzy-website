import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { TOOLS } from "@/lib/content";
import { site } from "@/lib/site";

import { ReceiptMaker } from "./receipt-maker";
import { pageMetadata } from "@/lib/seo";

const page = TOOLS[0];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "Free rent receipt generator for HRA (printable PDF)",
  description: page.description,
  ownImage: true,
});

export default function RentReceiptPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: page.title,
          url: `${site.url}${page.href}`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@id": `${site.url}/#org` },
        }}
      />
      <header className="article-head container no-print">
        <Breadcrumbs items={[{ name: "Free tools", href: "/tools" }, { name: "Rent receipt generator", href: page.href }]} />
        <h1>Rent receipt generator for HRA</h1>
        <p className="lede">
          Fill in the details once and get a receipt for every month, ready to print or save as PDF. Everything stays in
          your browser.
        </p>
      </header>
      <div className="container tool-wrap">
        <ReceiptMaker />
        <div className="prose tool-notes no-print">
          <h2>Good to know about HRA receipts</h2>
          <ul>
            <li>Employers usually ask for rent receipts to allow the HRA exemption. Each receipt shows the tenant, owner, amount, month and address.</li>
            <li>If the yearly rent is above ₹1,00,000, employers ask for the owner&apos;s PAN.</li>
            <li>A receipt for a cash payment above ₹5,000 normally carries a revenue stamp signed by the owner.</li>
            <li>HRA exemption is available only under the old tax regime.</li>
          </ul>
          <p className="article-note">General information, not tax advice. Your employer&apos;s rules decide what they accept.</p>
        </div>
      </div>
    </>
  );
}
