import type { Metadata } from "next";
import Link from "next/link";
import { LuBadgeIndianRupee, LuCheck, LuMinus, LuPlus } from "react-icons/lu";

import { PageHero } from "@/components/page-parts";
import { PricingCards } from "@/components/pricing-cards";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/pricing",
  title: "Pricing",
  description: `${site.name} is free for up to ${site.cloud.freePropertyLimit} properties. ${site.name} Cloud is ₹${site.cloud.priceRupees}/month for unlimited properties, backup and sync.`,
});

const ROWS: [string, boolean | string, boolean | string][] = [
  ["Rooms, tenants, rent, reminders, electricity", true, true],
  ["14 Indian languages", true, true],
  ["Works offline", true, true],
  ["Properties", `${site.cloud.freePropertyLimit}`, "Unlimited"],
  ["Account needed", "No", "Mobile + password"],
  ["Backup to the cloud", false, true],
  ["Restore on a new phone", false, true],
  ["Phones at once", "1", `${site.cloud.deviceLimit}`],
  ["Photos and ID papers backed up (encrypted)", false, true],
];

const FAQ = [
  ["What counts as a property?", "A building, house, shop complex or plot you add in the app. Rooms, floors and tenants inside it are unlimited on both plans. Properties in Trash don't count."],
  ["What if I stop paying?", `Nothing on your phone is locked or deleted. You keep viewing and editing everything; you just can't add a property beyond ${site.cloud.freePropertyLimit} until you renew. Cloud copies are kept for 90 days.`],
  ["Is GST included?", "The price shown at checkout is what you pay. Razorpay sends a receipt for every charge."],
  ["Can I get a refund?", "Cancel any time and Cloud runs to the end of the paid month. We refund charges made by mistake."],
] as const;

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <LuCheck className="yes" aria-label="Included" />;
  if (v === false) return <LuMinus className="no" aria-label="Not included" />;
  return <>{v}</>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        icon={LuBadgeIndianRupee}
        title={
          <>
            Simple pricing. <span className="soft-text">No surprises.</span>
          </>
        }
        lede={`Every feature is free for up to ${site.cloud.freePropertyLimit} properties. ${site.name} Cloud adds unlimited properties and a backup you never have to think about.`}
      />
      <section className="section band-cream" aria-label="Plans">
        <div className="container">
          <PricingCards />
          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Compare plans</th>
                  <th scope="col">Free</th>
                  <th scope="col">Cloud</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, free, cloud]) => (
                  <tr key={label}>
                    <th scope="row" style={{ fontWeight: 500 }}>
                      {label}
                    </th>
                    <td>
                      <Cell v={free} />
                    </td>
                    <td>
                      <Cell v={cloud} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="pfaq">
        <div className="container">
          <div className="section-head center">
            <h2 id="pfaq">Billing questions</h2>
          </div>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <LuPlus className="caret" aria-hidden />
                </summary>
                <div>{a}</div>
              </details>
            ))}
          </div>
          <p className="price-foot">
            Read the <Link href="/refund-policy" className="link">refund and cancellation policy</Link> and the{" "}
            <Link href="/terms" className="link">terms</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
