import { Tx, TxWords } from "@/components/i18n/tx";
import Link from "next/link";
import { LuBell, LuBuilding2, LuCalendarDays, LuCheck, LuCircleCheck, LuFingerprint, LuHistory, LuIdCard, LuShieldCheck, LuTrash2, LuX, LuZap } from "react-icons/lu";

import { site } from "@/lib/site";

import { FLOORS, ROOM_CLASS } from "./phone-screens";

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;
const d = (n: number) => ({ "--d": n }) as Vars;

export function SectionHead({ id, eyebrow, title, text, center }: { id: string; eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "section-head center" : "section-head"} data-reveal="words">
      <span className="eyebrow">
        <span className="dot" /> <Tx s={eyebrow} />
      </span>
      <h2 id={id}>
        <TxWords s={title} />
      </h2>
      {text ? <p>
          <Tx s={text} />
        </p> : null}
    </div>
  );
}

export function Features() {
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="container">
        <SectionHead
          id="features-title"
          eyebrow="Features"
          title="Your whole building, in your pocket."
          text="Built with owners in Pune, Nagpur and Indore. Nothing you don't need, everything you do."
        />
        <div className="bento">
          <article className="tile tile-wide" data-reveal style={d(0)}>
            <span className="tile-icon accent">
              <LuBuilding2 aria-hidden />
            </span>
            <h3><Tx s={"See every floor at a glance"} /></h3>
            <p><Tx s={"A seat-map view of your building. Full rooms, rooms with space and empty rooms, floor by floor. Tap any room to see who lives there and what they owe."} /></p>
            <div className="tile-visual building-rooms rooms-wave" aria-hidden style={{ gridTemplateColumns: "repeat(10, 1fr)" }}>
              {FLOORS.flatMap((f) => f.rooms).map((r, i) => (
                <span key={i} className={ROOM_CLASS[r]} style={{ "--r": i } as Vars} />
              ))}
            </div>
          </article>
          <article className="tile" data-reveal style={d(1)}>
            <span className="tile-icon">
              <LuBell aria-hidden />
            </span>
            <h3><Tx s={"Rent on time"} /></h3>
            <p><Tx s={"Due dates, part payments and receipts. A WhatsApp reminder in the tenant's own language, in one tap."} /></p>
            <div className="wa" aria-hidden>
              <div className="wa-bubble">
                नमस्ते अर्जुन जी, दिसंबर का ₹8,500 किराया 5 तारीख को देय है। धन्यवाद!
                <small>9:41 ✓✓</small>
              </div>
              <span className="wa-lang"><Tx s="Sent in Hindi, the tenant's language" /></span>
            </div>
          </article>
          {[
            { icon: LuIdCard, t: "Tenants and IDs", p: "Photo, Aadhaar, guardian, police verification status. All in one profile.", c: "tile tile-third" },
            { icon: LuZap, t: "Electricity", p: "Meter photos and readings. Bills split fairly between roommates.", c: "tile tile-third" },
            { icon: LuCalendarDays, t: "Rent by the night", p: "Farmhouse or villa? A booking calendar, advances, deposits and monthly profit.", c: "tile" },
            { icon: LuHistory, t: "Move-out and history", p: "Deposits settled, rooms freed, every past tenant one search away.", c: "tile" },
            { icon: LuFingerprint, t: "Locked with your PIN", p: "Fingerprint or a 4-digit PIN keeps the app private, even if someone else picks up your phone.", c: "tile tile-half" },
            { icon: LuTrash2, t: "Undo anything", p: "Deleted a property or tenant by mistake? It waits in Trash, ready to restore.", c: "tile tile-half" },
          ].map((x, i) => (
            <article key={x.t} className={x.c} data-reveal style={d((i % 3) + 1)}>
              <span className="tile-icon">
                <x.icon aria-hidden />
              </span>
              <h3><Tx s={x.t} /></h3>
              <p><Tx s={x.p} /></p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { n: 14, label: "Indian languages" },
  { n: 100, suffix: "%", label: "Works offline" },
  { n: 0, label: "Tenant records on our servers" },
  { n: 0, prefix: "₹", label: "To start, no card needed" },
];

export function Stats() {
  return (
    <section className="section-tight" aria-label={`${site.name} in numbers`}>
      <div className="container">
        <div className="stats-strip">
          {STATS.map((s, i) => (
            <div key={s.label} data-reveal style={d(i)}>
              <b data-count={s.n} data-prefix={s.prefix} data-suffix={s.suffix}>
                {s.prefix}
                {s.n}
                {s.suffix}
              </b>
              <span><Tx s={s.label} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Privacy() {
  return (
    <section className="section" id="privacy" aria-labelledby="privacy-title">
      <div className="container">
        <SectionHead
          id="privacy-title"
          eyebrow="Your data"
          title="Your tenants stay on your phone."
          text={`${site.name} is local-first. Names, phone numbers, ID papers and photos are stored on your device, not on ours.`}
        />
        <div className="privacy-grid">
          <article className="privacy-card" data-reveal style={d(0)}>
            <span className="tile-icon accent">
              <LuShieldCheck aria-hidden />
            </span>
            <h3><Tx s={"Never leaves your phone"} /></h3>
            <ul className="tile-list">
              {["Tenant names, numbers and addresses", "Aadhaar and ID photos", "Exact rent and deposits", "Property addresses and notes"].map((t) => (
                <li key={t}>
                  <LuX aria-hidden style={{ color: "var(--danger)" }} /> <Tx s={t} />
                </li>
              ))}
            </ul>
          </article>
          <article className="privacy-card" data-reveal style={d(1)}>
            <span className="tile-icon">
              <LuCircleCheck aria-hidden />
            </span>
            <h3><Tx s={"What we may see, if you allow it"} /></h3>
            <ul className="tile-list">
              {["Counts like rooms and vacant beds", "Your city and app language", "Crash reports with personal text removed", "Turn it off any time in Settings"].map((t) => (
                <li key={t}>
                  <LuCheck aria-hidden /> <Tx s={t} />
                </li>
              ))}
            </ul>
            <Link href="/privacy" className="link">
              <Tx s="Read the privacy policy" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
