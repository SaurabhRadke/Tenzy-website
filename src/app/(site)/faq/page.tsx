import type { Metadata } from "next";
import Link from "next/link";
import { LuCircleHelp } from "react-icons/lu";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-parts";
import { SITE_FAQ } from "@/lib/faq-data";
import { launched } from "@/lib/launch";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "/faq";
const DESCRIPTION = `Straight answers about ${site.name}: what it is, whether it is free, how it works offline, where tenant data is kept, which languages and devices it supports.`;

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Tenzy FAQ: what it is, what it costs and where your data lives",
  description: DESCRIPTION,
  ownImage: true,
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={pageSchema({ type: "WebPage", path: PATH, name: "Tenzy questions and answers", description: DESCRIPTION })} />
      <PageHero
        icon={LuCircleHelp}
        title={
          <>
            Questions about Tenzy. <span className="soft-text">Straight answers.</span>
          </>
        }
        lede="What Tenzy is, what it costs, how it works without internet and where your tenants' details are kept."
      />
      <div className="container section-tight">
        <Breadcrumbs items={[{ name: "FAQ", href: PATH }]} />
        <div className="prose" style={{ maxWidth: 780 }}>
          <FaqSection faqs={SITE_FAQ} id="questions" title="Everything owners ask us" />
          <p>
            Still have a question? Write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>, read our{" "}
            <Link href="/guides">guides for owners</Link>, or see the <Link href="/pg-management-software">PG and hostel app checklist</Link>.{" "}
            {launched ? "Get the app from the home page." : "Join the waitlist on the home page to hear when the app is ready."}
          </p>
        </div>
      </div>
    </>
  );
}
