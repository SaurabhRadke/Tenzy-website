import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowLeft, LuCloud, LuShieldCheck, LuSmartphone, LuWifiOff } from "react-icons/lu";

import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";

import { Logo } from "./logo";

const CLOUD_ART = {
  title: "Your rentals, safe in the cloud.",
  text: `One account for the ${site.name} app and this website. The free plan never needs one.`,
  points: [
    { icon: LuCloud, text: "Automatic backup of rooms, tenants and photos" },
    { icon: LuSmartphone, text: "Restore on a new phone, use on up to 3 phones" },
    { icon: LuWifiOff, text: "Still works fully offline" },
    { icon: LuShieldCheck, text: "Tenant ID papers encrypted before upload" },
  ],
};

// While Cloud is off, only the admin sign-in uses this layout: say only what the app does today.
const LOCAL_ART = {
  title: site.tagline,
  text: "Owners need no account. Their records stay on their phone.",
  points: [
    { icon: LuSmartphone, text: "Tenant details stored only on the owner's phone" },
    { icon: LuWifiOff, text: "Works fully offline" },
    { icon: LuShieldCheck, text: "This dashboard shows usage counts, never tenant details" },
  ],
};

const ART = cloudEnabled ? CLOUD_ART : LOCAL_ART;

// Two-column sign-in layout: cream story panel on the left, the form on the right.
export function AuthShell({ title, lede, children, foot }: { title: ReactNode; lede: ReactNode; children: ReactNode; foot?: ReactNode }) {
  return (
    <main className="auth" id="main">
      <section className="auth-art" aria-label={cloudEnabled ? `${site.name} Cloud` : site.name}>
        <Link href="/" className="brand-link" aria-label={`${site.name} home`}>
          <Logo tone="day" height={30} priority />
        </Link>
        <div className="auth-hero hero-in">
          <h1>{ART.title}</h1>
          <p>{ART.text}</p>
          <ul className="auth-points">
            {ART.points.map((p) => (
              <li key={p.text}>
                <p.icon aria-hidden /> {p.text}
              </li>
            ))}
          </ul>
        </div>
        <small>© 2026 {site.name}</small>
      </section>

      <section className="auth-panel">
        <div className="auth-card hero-in">
          <Link href="/" className="brand-link mobile-brand" aria-label={`${site.name} home`}>
            <Logo height={26} />
          </Link>
          <header>
            <h2>{title}</h2>
            <p>{lede}</p>
          </header>
          {children}
          <div className="auth-foot">
            <Link href="/">
              <LuArrowLeft aria-hidden /> Back to {site.name}
            </Link>
            {foot ?? (
              <span>
                <LuShieldCheck aria-hidden /> Secure sign-in
              </span>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
