import type { Metadata } from "next";
import Link from "next/link";
import { LuCalendarDays, LuHandCoins, LuHouse, LuReceipt, LuShieldCheck, LuWallet } from "react-icons/lu";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-parts";
import { FARMHOUSE_FAQ } from "@/lib/faq-data";
import { launched } from "@/lib/launch";
import { pageMetadata, pageSchema } from "@/lib/seo";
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

export default function FarmhouseRentalPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "WebPage", path: PATH, name: TITLE, description: DESCRIPTION })} />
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

        <div className="prose" style={{ maxWidth: 820, marginBottom: 48 }}>
          <p className="quick-answer">
            <strong>Quick answer: </strong>
            {site.name} is a farmhouse and villa rental app for owners in India. It keeps one booking calendar that refuses
            clashing dates, works out the price from your weekday, weekend and weekly rates, tracks advances, balances and
            refundable deposits, and shows monthly profit after expenses. It works offline and is free to use.
          </p>
        </div>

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

          <FaqSection faqs={FARMHOUSE_FAQ} title="Questions owners ask" />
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
