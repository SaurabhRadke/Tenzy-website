import type { Metadata } from "next";
import Link from "next/link";
import { LuBedDouble } from "react-icons/lu";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-parts";
import { PG_SOFTWARE_FAQ } from "@/lib/faq-data";
import { launched } from "@/lib/launch";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "/pg-management-software";
const TITLE = "PG and hostel management app for India: what to look for";
const DESCRIPTION = `A checklist for choosing PG and hostel management software in India, how a notebook, Excel and an app compare, and what ${site.name} does for owners.`;

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, ownImage: true });

const CRITERIA: { need: string; notebook: string; sheet: string; app: string }[] = [
  { need: "Which beds are free right now", notebook: "Read every page", sheet: "Filter by hand", app: "Floor and room map with bed status" },
  { need: "Who has paid this month", notebook: "Tick marks, easy to miss", sheet: "A column per month", app: "Rent due and paid for every tenant" },
  { need: "Part payments and balances", notebook: "Written in margins", sheet: "Needs formulas", app: "Recorded as part payments, balance shown" },
  { need: "Rent reminders", notebook: "Remember to message", sheet: "Remember to message", app: "Reminder ready to send on WhatsApp" },
  { need: "Tenant ID and police verification", notebook: "Loose photocopies", sheet: "Files in a folder", app: "Profile with ID photos and verification status" },
  { need: "Electricity readings and splitting", notebook: "Calculator and paper", sheet: "Formulas to maintain", app: "Sub-meter readings and bill split" },
  { need: "Works with no signal", notebook: "Yes", sheet: "Usually", app: "Depends on the app, so check" },
  { need: "Survives a lost phone or book", notebook: "No copy", sheet: "If backed up", app: "Depends on backup, so check" },
];

const CHECKLIST = [
  "A room and bed map, so vacant beds are visible at a glance.",
  "Tenant profiles with ID photos, emergency contact and police verification status.",
  "Rent tracking that handles part payments, deposits and receipts.",
  "Rent reminders on WhatsApp, in the tenant's own language.",
  "Electricity sub-meter readings and a fair way to split shared bills.",
  "Offline use, because signal is poor in many rooms and small towns.",
  "Clear answers on where tenant data is stored and who can read it.",
  "A language you and your staff read comfortably.",
];

export default function PgSoftwarePage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "WebPage", path: PATH, name: TITLE, description: DESCRIPTION })} />
      <PageHero
        icon={LuBedDouble}
        title={
          <>
            A PG and hostel management app, <span className="soft-text">chosen with a checklist.</span>
          </>
        }
        lede="What to look for, how a notebook, Excel and an app compare, and what Tenzy does for an Indian PG or hostel owner."
      />
      <div className="container section-tight">
        <Breadcrumbs items={[{ name: "PG and hostel app", href: PATH }]} />
        <div className="prose" style={{ maxWidth: 820 }}>
          <p className="quick-answer">
            <strong>Quick answer: </strong>
            PG management software is an app that tracks beds, tenants, rent, deposits and electricity for a paying-guest
            house or hostel. A good one shows vacant beds, records part payments, sends rent reminders on WhatsApp, keeps
            tenant ID and police verification status and works offline. {site.name} does all of this on the owner&apos;s
            phone, in 14 Indian languages.
          </p>

          <h2>What does PG management software do?</h2>
          <p>
            PG management software replaces the register, the Excel sheet and the WhatsApp scroll with one picture of
            the property: every floor, room and bed; who lives where; what rent is due; which deposits are held; and
            which electricity bills are pending. It is built for the way Indian PGs and hostels actually run, with rent
            paid in parts, tenants who come and go mid-month, and owners who work from a phone.
          </p>

          <h2>Notebook, Excel or an app?</h2>
          <p>
            All three can work for a small house. The differences show up when the questions get harder: who has not paid,
            who owes a balance, which tenant still has no police verification. Here is how they compare.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">You need to know</th>
                <th scope="col">Notebook</th>
                <th scope="col">Excel or Sheets</th>
                <th scope="col">A PG app like {site.name}</th>
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((c) => (
                <tr key={c.need}>
                  <th scope="row">{c.need}</th>
                  <td>{c.notebook}</td>
                  <td>{c.sheet}</td>
                  <td>{c.app}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>A checklist for choosing a PG management app</h2>
          <ol>
            {CHECKLIST.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>

          <h2>How Tenzy handles a PG or hostel</h2>
          <p>
            {site.name} keeps a floor-by-floor map of rooms and beds, a profile for every tenant with ID photos and police
            verification status, and rent tracking with part payments and receipts. It opens WhatsApp with a rent reminder
            ready in the tenant&apos;s language, records electricity sub-meter readings and splits shared bills by days
            stayed. Everything is stored on the owner&apos;s phone, works offline and is free to use.
          </p>
          <p>
            Owners who also rent a farmhouse or villa by the night can keep both in one app:{" "}
            <Link href="/farmhouse-rental-app">see the farmhouse rental app</Link>.
          </p>

          <FaqSection faqs={PG_SOFTWARE_FAQ} title="PG management app questions" />

          <h2>Related guides and tools</h2>
          <ul>
            <li><Link href="/guides/pg-management">How to run a PG or hostel: a practical guide for owners</Link></li>
            <li><Link href="/guides/rent-reminder-messages">Rent reminder messages for WhatsApp</Link></li>
            <li><Link href="/guides/tenant-police-verification">Tenant police verification in India</Link></li>
            <li><Link href="/tools/electricity-bill-split">Electricity bill split calculator</Link></li>
          </ul>
        </div>

        <aside className="article-cta" style={{ marginTop: 40 }}>
          <div>
            <strong>See it on your own PG</strong>
            <p>{site.name} is free and keeps your data on your phone.</p>
          </div>
          <Link href={launched ? "/#download" : "/#waitlist"} className="btn btn-primary">
            {launched ? `Get ${site.name}` : "Join the waitlist"}
          </Link>
        </aside>
      </div>
    </>
  );
}
