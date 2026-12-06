import Link from "next/link";

import { site } from "@/lib/site";

// A plain definition near the top of the home page. Search and answer engines look for "X is a …" sentences to
// explain a product; this one names Tenzy, says who it is for and lists the facts people ask about most.
const FACTS: [string, string][] = [
  ["Built for", "Owners of PGs, hostels, flats, shops and farmhouses in India"],
  ["Price", "Free to use, no ads"],
  ["Works", "Offline, on your phone"],
  ["Languages", `${site.languages.length} Indian languages`],
  ["Your data", "Stays on your phone"],
];

export function WhatIsTenzy() {
  return (
    <section className="section-tight" id="what-is-tenzy" aria-labelledby="what-is-title">
      <div className="container">
        <div className="prose" style={{ maxWidth: 820, marginInline: "auto" }}>
          <h2 id="what-is-title">What is Tenzy?</h2>
          <p>
            Tenzy is a rent and tenant management app for property owners in India. It is built for PGs, hostels, flats,
            shops and farmhouses, and replaces the notebook, the calculator and the WhatsApp scroll with one clear
            picture of every room, every tenant and every rupee. Tenzy keeps a floor-by-floor map of rooms and beds,
            tenant profiles with ID photos and police verification status, rent with part payments and receipts,
            WhatsApp rent reminders in the tenant&apos;s language, and electricity bills split by days stayed. It works
            offline, stores data on the owner&apos;s phone, supports {site.languages.length} Indian languages and is free
            to use.
          </p>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p>
            More: <Link href="/faq">questions and answers</Link>, the <Link href="/pg-management-software">PG and hostel app
            checklist</Link>, and our <Link href="/guides">guides for owners</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
