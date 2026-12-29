import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { TOOLS } from "@/lib/content";
import { BILL_SPLIT_FAQ } from "@/lib/faq-data";

import { BillSplitter } from "./bill-splitter";
import { pageMetadata, toolSchema } from "@/lib/seo";

const page = TOOLS[1];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "Electricity bill split calculator for roommates and tenants",
  description: page.description,
  ownImage: true,
});

export default function BillSplitPage() {
  return (
    <>
      <JsonLd data={toolSchema(page, "UtilitiesApplication")} />
      <header className="article-head container">
        <Breadcrumbs items={[{ name: "Free tools", href: "/tools" }, { name: "Electricity bill split", href: page.href }]} />
        <h1>Electricity bill split calculator</h1>
        <p className="lede">
          Enter the meter readings and who stayed how long. Everyone pays for the days they were actually there.
        </p>
      </header>
      <div className="container tool-wrap">
        <BillSplitter />
        <div className="prose tool-notes">
          <p className="quick-answer">
            <strong>Quick answer: </strong>
            To split an electricity bill fairly, multiply units used by the rate per unit, add any fixed charge, divide by the
            total days everyone stayed, then multiply by each person&apos;s own days. A ₹1,168 bill shared by one person for 30
            days and another for 15 days comes to ₹778.67 and ₹389.33.
          </p>
          <h2>How the split works</h2>
          <ol>
            <li>Units used = current reading − previous reading.</li>
            <li>Bill = units × rate per unit, plus any fixed charge you want to share.</li>
            <li>Each person&apos;s share = bill × their days ÷ total days of everyone together.</li>
          </ol>
          <p>
            Read the meter on the same date every month and keep a photo. Your state electricity board&apos;s tariff
            decides the rate; slabs and fixed charges differ by state.
          </p>
          <FaqSection faqs={BILL_SPLIT_FAQ} title="Electricity bill split questions" />
        </div>
      </div>
    </>
  );
}
