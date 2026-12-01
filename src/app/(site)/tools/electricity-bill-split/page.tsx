import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { TOOLS } from "@/lib/content";
import { site } from "@/lib/site";

import { BillSplitter } from "./bill-splitter";
import { pageMetadata } from "@/lib/seo";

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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: page.title,
          url: `${site.url}${page.href}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@id": `${site.url}/#org` },
        }}
      />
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
        </div>
      </div>
    </>
  );
}
