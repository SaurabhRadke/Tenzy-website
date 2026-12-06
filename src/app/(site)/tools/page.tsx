import type { Metadata } from "next";
import { LuCalculator } from "react-icons/lu";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContentCards } from "@/components/content-cards";
import { PageHero } from "@/components/page-parts";
import { TOOLS } from "@/lib/content";
import { JsonLd } from "@/components/json-ld";
import { collectionSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/tools",
  title: "Free tools for landlords and PG owners",
  description: "Free tools for Indian landlords and PG owners: a rent receipt generator for HRA claims and an electricity bill split calculator. No sign-up needed.",
});

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={collectionSchema({
          path: "/tools",
          name: "Free tools for landlords and PG owners",
          description: "A rent receipt generator for HRA claims and an electricity bill split calculator.",
          items: TOOLS,
        })}
      />
      <PageHero
        icon={LuCalculator}
        title={
          <>
            Free tools. <span className="soft-text">No sign-up.</span>
          </>
        }
        lede="Small things owners and tenants do every month, done in a minute. Everything runs in your browser."
      />
      <div className="container section-tight">
        <Breadcrumbs items={[{ name: "Free tools", href: "/tools" }]} />
        <ContentCards items={TOOLS} />
      </div>
    </>
  );
}
