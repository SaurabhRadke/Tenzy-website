import type { Metadata } from "next";

import { Article } from "@/components/article";
import { GUIDES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = GUIDES[2];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "Rent agreement basics: 11-month agreement, stamp duty, deposit",
  description: page.description,
  type: "article",
  publishedTime: page.updated,
  ownImage: true,
});

const TOC = [
  { id: "why11", label: "Why 11 months?" },
  { id: "stamp", label: "Stamp duty and e-stamping" },
  { id: "include", label: "What to include" },
  { id: "deposit", label: "Security deposit" },
  { id: "mta", label: "The Model Tenancy Act" },
  { id: "renewal", label: "Renewals and rent increases" },
];

const QUICK_ANSWER =
  "Most rental agreements in India run for 11 months because, under the Registration Act, 1908, a lease of more than one year must be registered, and an 11-month agreement avoids compulsory registration. Stamp duty depends on the state. The Model Tenancy Act, 2021 caps the security deposit at two months' rent for homes, but only where a state has adopted it.";

const FAQS = [
  { q: "Why are rent agreements made for 11 months?", a: "Under the Registration Act, 1908, a lease for more than one year, or from year to year, must be registered at the sub-registrar's office with registration fees. Keeping the agreement to 11 months avoids that requirement, so many owners sign for 11 months and renew." },
  { q: "Does a rent agreement have to be registered?", a: "Registration is required for a lease of more than one year. An 11-month agreement avoids it, but a registered agreement is stronger evidence in a dispute. For long stays or commercial property, registration can still be worth it. Check your state's current rules." },
  { q: "How much security deposit does the Model Tenancy Act, 2021 allow?", a: "The Model Tenancy Act, 2021 caps the security deposit at two months' rent for residential property and six months' rent for non-residential property. It is a model law for states to adopt, so it applies only where your state has adopted it. Check your state's current law." },
  { q: "What should a rent agreement include?", a: "A rent agreement should include the names, addresses and IDs of owner and tenant, the property and its fittings, the monthly rent, due date and late fee, the deposit and refund conditions, the start date, duration and notice period, who pays electricity and repairs, rent increase terms and house rules." },
];

const SOURCES = [
  { label: "PRS Legislative Research: summary of the Model Tenancy Act, 2021", href: "https://prsindia.org/billtrack/the-model-tenancy-act-2021" },
  { label: "India Code: central Acts, including the Registration Act, 1908", href: "https://www.indiacode.nic.in/" },
  { label: "Ministry of Housing and Urban Affairs: Model Tenancy Act, 2021", href: "https://www.mohua.gov.in/" },
];

export default function RentAgreementGuide() {
  return (
    <Article page={page} toc={TOC} quickAnswer={QUICK_ANSWER} faqs={FAQS} sources={SOURCES}>
      <p>
        A written rent agreement is the simplest protection for both owner and tenant. Here is what most owners in India
        need to know before signing one.
      </p>

      <h2 id="why11">Why most agreements are for 11 months</h2>
      <p>
        Under the Registration Act, 1908, a lease for more than one year (or from year to year) must be registered.
        Registration means visiting the sub-registrar&apos;s office and paying registration fees. Keeping the agreement
        to 11 months avoids compulsory registration, which is why the 11-month agreement became common. Many owners
        then renew every 11 months.
      </p>
      <p>
        A registered agreement is stronger evidence if there is ever a dispute, so for long stays or commercial
        property, registration can still be worth it.
      </p>

      <h2 id="stamp">Stamp duty and e-stamping</h2>
      <p>
        Rent agreements are printed on stamp paper or e-stamped, and the stamp duty depends on your state and on the
        rent, deposit and duration. Many states offer e-stamping online or through authorised vendors. Check your
        state&apos;s stamp duty rules or ask a local vendor for the current amount.
      </p>

      <h2 id="include">What to include</h2>
      <ul>
        <li>Names, addresses and IDs of owner and tenant</li>
        <li>Property address and what is rented (room, bed, flat, shop), with furniture and fittings</li>
        <li>Monthly rent, due date, payment mode and late fee if any</li>
        <li>Security deposit and refund conditions</li>
        <li>Start date, duration and notice period for either side</li>
        <li>Who pays electricity, water, maintenance and repairs</li>
        <li>Rent increase terms on renewal</li>
        <li>House rules, guests, pets, subletting</li>
      </ul>

      <h2 id="deposit">Security deposit</h2>
      <p>
        Deposits vary widely by city: a couple of months&apos; rent is common in many places, and some cities expect
        much more. Write the amount and the refund conditions into the agreement, record the payment, and refund on
        move-out with any deductions explained in writing.
      </p>

      <h2 id="mta">The Model Tenancy Act, 2021</h2>
      <p>
        The central government&apos;s Model Tenancy Act, 2021 is a model law for states to adopt. Among other things it
        caps the security deposit at two months&apos; rent for residential and six months&apos; for non-residential
        property, and expects tenancies to be in writing and reported to a rent authority. It applies only where your
        state has adopted it, so check your state&apos;s current law.
      </p>

      <h2 id="renewal">Renewals and rent increases</h2>
      <p>
        Agree the increase at renewal in writing, for example a fixed percentage. Note the new rent and the date it
        starts, and keep the old and new agreements together.
      </p>
    </Article>
  );
}
