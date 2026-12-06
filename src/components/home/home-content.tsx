import { Tx } from "@/components/i18n/tx";
import Link from "next/link";
import { LuCloud, LuPlus } from "react-icons/lu";

import { ContentCards } from "@/components/content-cards";
import { Download } from "@/components/home/download";
import { Features, Privacy, SectionHead, Stats } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { PropertyTypes } from "@/components/home/property-types";
import { Story } from "@/components/home/story";
import { WhatIsTenzy } from "@/components/home/what-is";
import { JsonLd } from "@/components/json-ld";
import { PricingCards } from "@/components/pricing-cards";
import { GUIDES, TOOLS } from "@/lib/content";
import { homeJsonLd } from "@/lib/home-seo";
import type { PageLang } from "@/lib/i18n/languages";
import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";

// Shown in place of the Cloud answers while Cloud is off.
const LOCAL_FAQS: { q: string; a: string }[] = [
  { q: "Do I need internet?", a: "No. Everything works offline. Internet is only used for maps, WhatsApp and the usage stats you can switch off." },
  { q: "Is it really free?", a: "Yes. Every feature, no ads, no property limit." },
  {
    q: "What happens if I lose my phone?",
    a: "Your records live only on your phone, so keep it locked and use your phone's own backup. We keep no copy and cannot restore them.",
  },
  { q: "Can my tenants see anything?", a: `No. ${site.name} is for owners only. Tenants never get access to your data, and we never contact them.` },
];

const CLOUD_FAQS: { q: string; a: string }[] = [
  {
    q: "Do I need internet?",
    a: "No. Everything works offline. Internet is only used for maps, WhatsApp, and Tenzy Cloud backup if you choose it.",
  },
  {
    q: "Is the free plan really free?",
    a: `Yes. Every feature, no ads, no time limit, for up to ${site.cloud.freePropertyLimit} properties. You only pay if you want more properties or cloud backup.`,
  },
  {
    q: "What happens if I lose my phone?",
    a: "On the free plan your data lives only on that phone, so keep it locked and use your phone's own backup. With Tenzy Cloud, sign in on the new phone and everything comes back.",
  },
  {
    q: "Can my tenants see anything?",
    a: `No. ${site.name} is for owners only. Tenants never get access to your data, and we never contact them.`,
  },
  {
    q: "Why can't I buy Tenzy Cloud inside the app?",
    a: "App store rules. You subscribe here on the website with UPI Autopay or a card, then sign in with the same mobile number in the app.",
  },
  {
    q: "How do I cancel?",
    a: "From your account page, any time. Cloud stays on until the end of the month you paid for, and nothing on your phone is ever locked or deleted.",
  },
];

const FAQS = cloudEnabled ? CLOUD_FAQS : LOCAL_FAQS;

// The home page body, shared by "/", "/hi" and "/mr". The text language comes from the surrounding layout.
export function HomeContent({ lang }: { lang: PageLang }) {
  return (
    <>
      <JsonLd data={homeJsonLd(lang)} />
      <Hero />

      <div className="marquee" id="languages" aria-label={`Available in ${site.languages.length} languages`}>
        <div className="marquee-track">
          {[...site.languages, ...site.languages].map((l, i) => (
            <span key={i} aria-hidden={i >= site.languages.length}>
              {l}
            </span>
          ))}
        </div>
      </div>

      {lang === "en" && <WhatIsTenzy />}

      <Story />
      <PropertyTypes />
      <Features />
      <Stats />
      <Privacy />

      {cloudEnabled && (
      <section className="section band-cream" id="pricing" aria-labelledby="pricing-title">
        <div className="container">
          <SectionHead
            id="pricing-title"
            eyebrow="Pricing"
            title={`Free to run. ₹${site.cloud.priceRupees} to never lose a thing.`}
            text={`Start free. Move to ${site.name} Cloud when you have more properties or want a backup.`}
            center
          />
          <div data-reveal>
            <PricingCards />
          </div>
          <p className="price-foot">
            <LuCloud aria-hidden style={{ display: "inline", width: 16, height: 16, verticalAlign: -3, marginRight: 6 }} />
            <Tx s="Pay with UPI Autopay or card. Cancel any time." /> <Link href="/pricing" className="link"><Tx s="Compare plans" /></Link>
          </p>
        </div>
      </section>
      )}

      <section className="section" id="resources" aria-labelledby="resources-title">
        <div className="container">
          <SectionHead
            id="resources-title"
            eyebrow="Free for every owner"
            title="Guides and tools, no app needed."
            text="Rent receipts for HRA, fair electricity splits, police verification and rent agreements, explained simply."
          />
          <div data-reveal>
            <ContentCards items={[...TOOLS, ...GUIDES]} />
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container">
          <SectionHead id="faq-title" eyebrow="Questions" title="Straight answers." center />
          <div className="faq">
            {FAQS.map((f, i) => (
              <details key={f.q} data-reveal style={{ "--d": i % 3 } as React.CSSProperties}>
                <summary>
                  <Tx s={f.q} />
                  <LuPlus className="caret" aria-hidden />
                </summary>
                <div><Tx s={f.a} /></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Download source={lang === "en" ? "home" : `home-${lang}`} />
    </>
  );
}
