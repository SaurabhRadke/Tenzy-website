import type { Metadata } from "next";
import { LuBookOpen } from "react-icons/lu";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContentCards } from "@/components/content-cards";
import { PageHero } from "@/components/page-parts";
import { GUIDES, TOOLS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/guides",
  title: "Guides for PG, hostel and rental property owners",
  description: "Practical guides for Indian owners: running a PG or hostel, tenant police verification and rent agreements.",
});

export default function GuidesPage() {
  return (
    <>
      <PageHero
        icon={LuBookOpen}
        title={
          <>
            Guides for owners. <span className="soft-text">Plain and practical.</span>
          </>
        }
        lede="What PG, hostel, flat and shop owners in India ask us most, answered without jargon."
      />
      <div className="container section-tight">
        <Breadcrumbs items={[{ name: "Guides", href: "/guides" }]} />
        <ContentCards items={GUIDES} />
        <h2 className="section-title" style={{ marginTop: 56 }}>
          Free tools
        </h2>
        <ContentCards items={TOOLS} />
      </div>
    </>
  );
}
