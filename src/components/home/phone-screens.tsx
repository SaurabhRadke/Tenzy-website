import type { CSSProperties } from "react";
import { LuCamera, LuCheck, LuIdCard, LuMessageCircle, LuPhone, LuShieldCheck, LuZap } from "react-icons/lu";

// Pure-CSS app screens for the phone mock-ups (no screenshots to download, sharp at any size).
// The data is made up but shaped exactly like the app's own screens.

type Vars = CSSProperties & Record<`--${string}`, string | number>;
type Room = "f" | "p" | "e";

export const FLOORS: { name: string; note: string; rooms: Room[] }[] = [
  { name: "Floor 3", note: "9 of 10 full", rooms: ["f", "f", "p", "f", "f", "f", "f", "f", "f", "e"] },
  { name: "Floor 2", note: "7 of 10 full", rooms: ["p", "f", "f", "e", "f", "e", "f", "f", "p", "f"] },
  { name: "Floor 1", note: "8 of 10 full", rooms: ["f", "f", "e", "f", "p", "f", "f", "f", "f", "e"] },
];
export const ROOM_CLASS = { f: "room room-full", p: "room room-part", e: "room room-empty" } as const;

export function FloorPlan({ compact }: { compact?: boolean }) {
  let n = 0;
  return (
    <div className={compact ? "floor-plan compact" : "floor-plan"}>
      {FLOORS.map((f) => (
        <div key={f.name} className="floor-row">
          <div className="floor-label">
            <span>{f.name}</span>
            <span>{f.note}</span>
          </div>
          <div className="building-rooms">
            {f.rooms.map((r, i) => (
              <span key={i} className={ROOM_CLASS[r]} style={{ "--r": n++ } as Vars} />
            ))}
          </div>
        </div>
      ))}
      <div className="legend">
        <span>
          <i className="lg-full" /> Full
        </span>
        <span>
          <i className="lg-part" /> Space
        </span>
        <span>
          <i className="lg-empty" /> Empty
        </span>
      </div>
    </div>
  );
}

export function HomeScreen() {
  return (
    <>
      <div className="app-head">
        <div>
          <small>Good morning</small>
          <strong>Sai Krupa PG</strong>
        </div>
        <span className="badge badge-ok">24 of 30 full</span>
      </div>
      <div className="app-stats">
        <div className="app-stat">
          <b>₹1.8L</b>
          <span>This month</span>
        </div>
        <div className="app-stat">
          <b>6</b>
          <span>Beds free</span>
        </div>
        <div className="app-stat">
          <b>3</b>
          <span>Rent due</span>
        </div>
      </div>
      <FloorPlan />
      <div className="app-rent">
        {[
          { i: "PS", n: "Priya S.", r: "Room 204 · due 5 Dec", s: "Paid", ok: true },
          { i: "AK", n: "Arjun K.", r: "Room 112 · due 1 Dec", s: "Due", ok: false },
        ].map((t) => (
          <div key={t.n} className="rent-line">
            <span className="avatar">{t.i}</span>
            <div className="grow">
              {t.n}
              <small>{t.r}</small>
            </div>
            <span className={t.ok ? "badge badge-ok" : "badge badge-warn"}>{t.s}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function BuildScreen() {
  return (
    <>
      <div className="app-head">
        <div>
          <small>New property · Hostel / PG</small>
          <strong>Sai Krupa PG</strong>
        </div>
        <span className="badge badge-accent">3 floors</span>
      </div>
      <div className="scr-chips">
        {["Corridor", "Single row", "Two corridors", "Around stairs"].map((c, i) => (
          <span key={c} className={i === 0 ? "scr-chip on" : "scr-chip"}>
            {c}
          </span>
        ))}
      </div>
      <FloorPlan />
      <div className="scr-row">
        <span>Beds per room</span>
        <b>3</b>
      </div>
      <div className="scr-row">
        <span>Rent per bed</span>
        <b>₹6,500</b>
      </div>
    </>
  );
}

function TenantScreen() {
  return (
    <>
      <div className="scr-profile">
        <span className="avatar big">AK</span>
        <strong>Arjun Kulkarni</strong>
        <small>Room 112 · Bed B · since 1 Aug</small>
      </div>
      <div className="scr-list">
        <div className="scr-item">
          <LuIdCard aria-hidden />
          <span>Aadhaar, front and back</span>
          <span className="badge badge-ok">
            <LuCheck aria-hidden /> Saved
          </span>
        </div>
        <div className="scr-item">
          <LuShieldCheck aria-hidden />
          <span>Police verification</span>
          <span className="badge badge-ok">Done</span>
        </div>
        <div className="scr-item">
          <LuPhone aria-hidden />
          <span>Guardian · father</span>
          <span className="badge">Added</span>
        </div>
      </div>
      <div className="app-stats two">
        <div className="app-stat">
          <b>₹10,000</b>
          <span>Deposit held</span>
        </div>
        <div className="app-stat">
          <b>₹6,500</b>
          <span>Monthly rent</span>
        </div>
      </div>
    </>
  );
}

function RentScreen() {
  return (
    <>
      <div className="app-head">
        <div>
          <small>December rent</small>
          <strong>₹1,56,000 of ₹1,95,000</strong>
        </div>
      </div>
      <div className="scr-progress">
        <span style={{ width: "80%" }} />
      </div>
      <div className="app-rent">
        {[
          { i: "PS", n: "Priya S.", r: "Room 204", s: "Paid", c: "badge-ok" },
          { i: "AK", n: "Arjun K.", r: "Room 112", s: "Due", c: "badge-warn" },
          { i: "RM", n: "Rahul M.", r: "Room 305", s: "Part paid", c: "badge-accent" },
        ].map((t) => (
          <div key={t.n} className="rent-line">
            <span className="avatar">{t.i}</span>
            <div className="grow">
              {t.n}
              <small>{t.r}</small>
            </div>
            <span className={`badge ${t.c}`}>{t.s}</span>
          </div>
        ))}
      </div>
      <div className="wa scr-wa">
        <div className="wa-bubble">
          नमस्ते अर्जुन जी, दिसंबर का ₹6,500 किराया 5 तारीख को देय है। धन्यवाद!
          <small>9:41 ✓✓</small>
        </div>
        <span className="wa-lang">
          <LuMessageCircle aria-hidden /> Sent on WhatsApp, in Hindi
        </span>
      </div>
    </>
  );
}

function PowerScreen() {
  return (
    <>
      <div className="app-head">
        <div>
          <small>Electricity · Room 204</small>
          <strong>November bill</strong>
        </div>
        <span className="badge">
          <LuCamera aria-hidden /> Photo
        </span>
      </div>
      <div className="scr-meter">
        <div>
          <small>Last reading</small>
          <b>1,240</b>
        </div>
        <LuZap aria-hidden />
        <div>
          <small>This reading</small>
          <b>1,318</b>
        </div>
      </div>
      <div className="scr-row">
        <span>78 units × ₹9</span>
        <b>₹702</b>
      </div>
      <div className="scr-list">
        {["Priya S.", "Neha P.", "Ritu D."].map((n) => (
          <div key={n} className="scr-item">
            <span className="avatar">{n.slice(0, 1)}</span>
            <span>{n}</span>
            <b>₹234</b>
          </div>
        ))}
      </div>
    </>
  );
}

export const STORY_SCREENS = [BuildScreen, TenantScreen, RentScreen, PowerScreen];

export function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div dir="ltr" className={className ? `phone ${className}` : "phone"}>
      <div className="phone-screen">
        <span className="phone-island" />
        {children}
      </div>
    </div>
  );
}
