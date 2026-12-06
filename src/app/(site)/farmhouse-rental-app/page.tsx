import type { Metadata } from "next";
import Link from "next/link";
import { LuCalendarDays, LuHandCoins, LuHouse, LuReceipt, LuShieldCheck, LuWallet } from "react-icons/lu";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-parts";
import { launched } from "@/lib/launch";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "/farmhouse-rental-app";
const TITLE = "Farmhouse and villa rental app for owners in India";
const DESCRIPTION =
  "Tenzy keeps bookings, availability, advances, security deposits, expenses and monthly profit for farmhouses, villas and holiday homes rented by the night or week. Works offline, in 14 languages.";

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, ownImage: true });

const FEATURES = [
  { icon: LuCalendarDays, title: "One calendar, no double bookings", text: "See booked, held and blocked nights at a glance. Dates that clash are refused, and a guest can arrive the day another leaves." },
  { icon: LuHandCoins, title: "Quote in seconds", text: "Set your weekday, weekend and weekly rates, cleaning fee and advance once. Pick dates and the price is worked out for you." },
  { icon: LuWallet, title: "Advances and balances", text: "Record every payment by date and mode. See who still owes you across upcoming and recent stays." },
  { icon: LuShieldCheck, title: "Deposits kept apart", text: "A refundable deposit is held, not counted as income. Refund it, or keep part for damage and only that part is earned." },
  { icon: LuReceipt, title: "Expenses by category", text: "Cleaning, caretaker, electricity, repairs, commission and more. See where the money went each month." },
  { icon: LuHouse, title: "Monthly profit and statement", text: "Income, expenses, profit, occupancy and average per night. Share a statement with a co-owner or export a CSV for your accountant." },
];

const FAQ = [
  { q: "Can I rent my farmhouse by the night in Tenzy?", a: "Yes. When you add a farmhouse, independent house or other property, choose \"By the night\" instead of monthly tenants. You get a booking calendar, rates, payments, deposits and expense tracking for that property." },
  { q: "Can one app handle both my PG and my farmhouse?", a: "Yes. Each property chooses how it is rented. Your PG or flats keep monthly rent and reminders, while the farmhouse uses nightly bookings." },
  { q: "How are cancellations handled?", a: "You set how many days ahead a guest gets a full refund and what share of the advance you keep for a late cancellation. A no-show or very late cancellation keeps what was received, and Tenzy shows the split before you confirm." },
  { q: "Are security deposits counted as income?", a: "No. A deposit is shown as money held until you refund it or keep part of it. Only the part you keep is counted as income." },
  { q: "Does it work without internet?", a: "Yes. Your bookings and records are stored on your phone and the app works offline." },
  { q: "Does Tenzy calculate GST?", a: "Not yet. Tenzy keeps clean records of every booking, payment and expense. Ask your chartered accountant how GST applies to your property." },
];

export default function FarmhouseRentalPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${site.url}${PATH}/#webpage`,
              url: `${site.url}${PATH}`,
              name: TITLE,
              description: DESCRIPTION,
              inLanguage: "en-IN",
              isPartOf: { "@id": `${site.url}/#website` },
              about: { "@id": `${site.url}/#org` },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
      <PageHero
        icon={LuHouse}
        title={
          <>
            Rent your farmhouse by the night. <span className="soft-text">Keep every rupee in order.</span>
          </>
        }
        lede="Bookings, availability, advances, deposits and expenses for farmhouses, villas and holiday homes, on your phone and offline."
      />
      <div className="container section-tight">
        <Breadcrumbs items={[{ name: "Farmhouse rentals", href: PATH }]} />

        <h2 className="section-title">Built for owners who rent by the night or week</h2>
        <div className="bento" style={{ marginTop: 24 }}>
          {FEATURES.map((f) => (
            <article key={f.title} className="tile">
              <span className="tile-icon">
                <f.icon aria-hidden />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>

        <div className="prose" style={{ marginTop: 56 }}>
          <h2>How it works</h2>
          <ol>
            <li>Add your farmhouse and choose <strong>By the night</strong>.</li>
            <li>Set your rates, advance, deposit and check-in times once.</li>
            <li>Add a booking: pick the dates, see the price, take the advance.</li>
            <li>Check the guest in and out, collect the balance, settle the deposit.</li>
            <li>Add expenses as they happen. At month end, read your profit and share the statement.</li>
          </ol>
          <p>
            New to the bookkeeping side? Read our guide to{" "}
            <Link href="/guides/farmhouse-rental-bookkeeping">farmhouse and villa rental bookkeeping</Link>.
          </p>

          <h2>Questions owners ask</h2>
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <aside className="article-cta" style={{ marginTop: 40 }}>
          <div>
            <strong>Try it on your farmhouse</strong>
            <p>{site.name} is free to start and keeps your data on your phone.</p>
          </div>
          <Link href={launched ? "/#download" : "/#waitlist"} className="btn btn-primary">
            {launched ? `Get ${site.name}` : "Join the waitlist"}
          </Link>
        </aside>
      </div>
    </>
  );
}
