import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { TOOLS } from "@/lib/content";
import { RENT_RECEIPT_FAQ } from "@/lib/faq-data";

import { ReceiptMaker } from "./receipt-maker";
import { pageMetadata, toolSchema } from "@/lib/seo";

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
      <JsonLd data={toolSchema(page, "FinanceApplication")} />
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
          <p className="quick-answer">
            <strong>Quick answer: </strong>
            To make a rent receipt for HRA, enter the tenant&apos;s and owner&apos;s names, the property address, the monthly
            rent and the months you need, then print or save as PDF and get the owner&apos;s signature. Add the owner&apos;s PAN
            when the yearly rent is above ₹1,00,000.
          </p>
          <h2>Good to know about HRA receipts</h2>
          <ul>
            <li>Employers usually ask for rent receipts to allow the HRA exemption. Each receipt shows the tenant, owner, amount, month and address.</li>
            <li>If the yearly rent is above ₹1,00,000, employers ask for the owner&apos;s PAN.</li>
            <li>A receipt for a cash payment above ₹5,000 normally carries a revenue stamp signed by the owner.</li>
            <li>HRA exemption is available only under the old tax regime.</li>
          </ul>
          <p className="article-note">General information, not tax advice. Your employer&apos;s rules decide what they accept.</p>
          <FaqSection faqs={RENT_RECEIPT_FAQ} title="Rent receipt questions" />
        </div>
      </div>
    </>
  );
}
