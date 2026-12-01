import { HomeLink } from "@/components/i18n/home-link";
import { Tx } from "@/components/i18n/tx";
import { LuArrowRight, LuCheck } from "react-icons/lu";

import { launched } from "@/lib/launch";
import { site } from "@/lib/site";

const FREE = [
  "Every feature: rooms, tenants, rent, reminders, electricity",
  `Up to ${site.cloud.freePropertyLimit} properties`,
  "Works fully offline, data stays on your phone",
  "No account, no sign-up",
];

const CLOUD = [
  "Everything in Free",
  "Unlimited properties",
  "Automatic backup of records and photos",
  "Restore on a new phone in minutes",
  `Use on up to ${site.cloud.deviceLimit} phones`,
  "ID papers encrypted before upload",
];

export function PricingCards() {
  return (
    <div className="pricing">
      <article className="price-card">
        <h3><Tx s="Free" /></h3>
        <p><Tx s="For owners starting out, or happy on one phone." /></p>
        <div className="price">
          <b>₹0</b>
          <span><Tx s="forever" /></span>
        </div>
        <ul className="tile-list">
          {FREE.map((f) => (
            <li key={f}>
              <LuCheck aria-hidden /> <Tx s={f} />
            </li>
          ))}
        </ul>
        <HomeLink href={launched ? "/#download" : "/#waitlist"} className="btn btn-outline btn-block btn-lg">
          <Tx s={launched ? "Download the app" : "Join the waitlist"} />
        </HomeLink>
      </article>
      <article className="price-card featured">
        <span className="badge badge-accent price-tag"><Tx s="Most owners" /></span>
        <h3>{site.name} Cloud</h3>
        <p><Tx s="For growing portfolios that can't afford to lose a record." /></p>
        <div className="price">
          <b>₹{site.cloud.priceRupees}</b>
          <span><Tx s="/ month" /></span>
        </div>
        <ul className="tile-list">
          {CLOUD.map((f) => (
            <li key={f}>
              <LuCheck aria-hidden /> <Tx s={f} />
            </li>
          ))}
        </ul>
        <HomeLink href={launched ? "/signup?next=/account" : "/#waitlist"} className="btn btn-accent btn-block btn-lg">
          <Tx s={launched ? `Get ${site.name} Cloud` : "Coming soon: join the waitlist"} /> <LuArrowRight aria-hidden />
        </HomeLink>
      </article>
    </div>
  );
}
