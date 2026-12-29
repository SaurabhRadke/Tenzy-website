import type { Metadata } from "next";

import { Article } from "@/components/article";
import { GUIDES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = GUIDES[1];

export const metadata: Metadata = pageMetadata({
  path: page.href,
  title: "Tenant police verification in India: guide for owners",
  description: page.description,
  type: "article",
  publishedTime: page.updated,
  ownImage: true,
});

const TOC = [
  { id: "what", label: "What it is" },
  { id: "required", label: "Is it compulsory?" },
  { id: "documents", label: "Documents to collect" },
  { id: "how", label: "How the process usually works" },
  { id: "pg", label: "PGs and hostels" },
  { id: "records", label: "Keeping records" },
];

const QUICK_ANSWER =
  "Tenant police verification means giving the local police the tenant's and the owner's details, with copies of ID, so they can check identity and address. Whether it is compulsory depends on the city or district: many police authorities require owners to report tenants and paying guests, while others only recommend it. Check your city police website or local station, and keep the acknowledgement.";

const FAQS = [
  { q: "Is police verification of tenants compulsory in India?", a: "It depends on where the property is. Many city police commissionerates and district authorities issue orders that make informing the police about tenants and paying guests compulsory, and breaking such an order can be an offence. Others only recommend it. Ask the local police station or check the city police website." },
  { q: "What documents are needed for tenant police verification?", a: "Collect the tenant's government photo ID such as Aadhaar, voter ID, driving licence or passport, a recent passport-size photo, a permanent address and phone number. Add employer details for working tenants, or college and a guardian's contact for students. Owners also need their own ID and proof of ownership." },
  { q: "How do I do police verification for a PG or hostel?", a: "Verify every new resident when they move in, not later in a batch. Get the form from the state police citizen portal or the local station, attach documents, submit online or in person and keep the acknowledgement. Some cities have separate PG or hostel registration, so ask the local police." },
  { q: "How should I store tenants' ID copies?", a: "Tenant ID copies are personal data, so store them securely, keep access limited and delete them when they are no longer needed. Note the verification status against each tenant as not started, submitted or done, and keep the acknowledgement or reference number." },
];

const SOURCES = [
  { label: "Delhi Police: citizen services, including tenant registration", href: "https://delhipolice.gov.in/" },
];

export default function PoliceVerificationGuide() {
  return (
    <Article page={page} toc={TOC} quickAnswer={QUICK_ANSWER} faqs={FAQS} sources={SOURCES}>
      <p>
        Police verification means telling the local police who is living in your property, so their identity and
        background can be checked. It protects you as an owner and helps the police if something ever goes wrong.
      </p>

      <h2 id="what">What tenant verification is</h2>
      <p>
        You fill a tenant information form with details of the tenant and of yourself, attach copies of documents, and
        submit it to the police station for the area, or online where your state&apos;s police offer it. The police may
        then check the tenant&apos;s records and address.
      </p>

      <h2 id="required">Is it compulsory?</h2>
      <p>
        It depends on where your property is. Many city police commissionerates and district authorities issue orders
        that make informing the police about tenants and paying guests compulsory, and not following such an order can
        be an offence. Others only recommend it. Check your city police website or ask the local police station. Even
        where it is optional, doing it is good practice.
      </p>

      <h2 id="documents">Documents to collect from the tenant</h2>
      <ul>
        <li>Government photo ID (Aadhaar, voter ID, driving licence or passport)</li>
        <li>A recent passport-size photo</li>
        <li>Permanent address and phone number</li>
        <li>For working tenants: employer name and address. For students: college and a guardian&apos;s contact</li>
        <li>References, if your local form asks for them</li>
      </ul>
      <p>You will also usually need your own ID and proof of ownership or authority over the property.</p>

      <h2 id="how">How the process usually works</h2>
      <ol>
        <li>Get the tenant verification form from your state police citizen portal or the local police station.</li>
        <li>Fill in tenant and owner details and attach the documents.</li>
        <li>Submit online or at the station, and keep the acknowledgement or reference number.</li>
        <li>Follow up if you don&apos;t hear back; some states let you track the status online.</li>
      </ol>

      <h2 id="pg">PGs and hostels</h2>
      <p>
        With many tenants and frequent changes, PG and hostel owners should verify every new resident when they move in,
        not in a batch later. Some cities have separate rules or registration for PGs and hostels; ask your local
        police station or municipal office.
      </p>

      <h2 id="records">Keeping records</h2>
      <p>
        Keep the acknowledgement and note the verification status against each tenant: not started, submitted, done.
        Tenant ID copies are personal data, so store them securely and delete them when you no longer need them.
      </p>
      <p>
        In the Tenzy app, every tenant profile has a police verification status and a place for ID photos, kept only on your
        phone.
      </p>
    </Article>
  );
}
