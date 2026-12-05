import type { Metadata } from "next";
import Link from "next/link";
import { LuHeart, LuLanguages, LuShieldCheck, LuWifiOff } from "react-icons/lu";

import { PageHero } from "@/components/page-parts";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/about",
  title: "About",
  description: `Why ${site.name} exists: a simple, private rent and tenant manager for Indian PG, hostel, flat and shop owners, in 14 languages.`,
});

const PRINCIPLES = [
  { icon: LuWifiOff, title: "Works without internet", text: "Owners run buildings from basements, terraces and small towns. Every feature works offline." },
  { icon: LuShieldCheck, title: "Your tenants' details stay with you", text: "Names, phone numbers, Aadhaar and photos are kept on your phone. We never sell data or show ads." },
  { icon: LuLanguages, title: "In your language", text: "Tenzy speaks 14 Indian languages, and sends rent reminders in each tenant's own language." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        icon={LuHeart}
        title={
          <>
            Made for owners, <span className="soft-text">kept simple.</span>
          </>
        }
        lede={`${site.name} is a rent and tenant manager for people who own PGs, hostels, flats and shops in India. It replaces the notebook and the WhatsApp scroll with one clear picture of every room, every tenant and every rupee.`}
      />
      <div className="container paths">
        {PRINCIPLES.map((p) => (
          <section key={p.title} className="path-card">
            <span className="tile-icon accent">
              <p.icon aria-hidden />
            </span>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </section>
        ))}
        <section className="path-card">
          <h2>Talk to us</h2>
          <p>
            We read every message. Write to <a className="link" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>, or see{" "}
            <Link className="link" href="/contact">
              all the ways to reach us
            </Link>
            .
          </p>
          <p className="muted">{site.legalEntity}</p>
        </section>
      </div>
    </>
  );
}
