import type { Metadata } from "next";
import { LuClock, LuInfo, LuSmartphone, LuTrash2, LuZap } from "react-icons/lu";

import { PageHero } from "@/components/page-parts";
import { site } from "@/lib/site";

import { DeletionForm } from "./deletion-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/delete-my-data",
  title: "Delete my data",
  description: `Ask ${site.name} to delete the usage stats or contact details you shared. Done instantly in the app, or within 30 days by web request.`,
});

export default function DeleteMyDataPage() {
  return (
    <>
      <PageHero
        icon={LuTrash2}
        title={
          <>
            Delete <span className="soft-text">my data.</span>
          </>
        }
        lede="Remove anything you shared with us. Two ways to do it — pick the one that fits."
      />
      <div className="container paths">
        <section className="path-card reveal-up" aria-labelledby="have-app">
          <span className="tile-icon mint">
            <LuZap aria-hidden />
          </span>
          <h2 id="have-app">I still have the app</h2>
          <p>The quickest way. It works straight away.</p>
          <ol className="steps">
            <li>Open Settings</li>
            <li>Tap Privacy and data</li>
            <li>Tap Delete my data from {site.name} servers</li>
          </ol>
          <p className="path-note">
            <LuSmartphone aria-hidden />
            <span>Data on a phone is removed when you delete the app.</span>
          </p>
        </section>

        <section className="path-card reveal-up" aria-labelledby="no-app">
          <span className="tile-icon">
            <LuClock aria-hidden />
          </span>
          <h2 id="no-app">I no longer have the app</h2>
          <p>
            Enter the mobile number or email you shared with us. We will find and delete your data within 30 days.
          </p>
          <DeletionForm />
          <p className="path-note" style={{ background: "var(--accent-soft)" }}>
            <LuInfo aria-hidden style={{ color: "var(--accent)" }} />
            <span>We only use what you enter here to process this request.</span>
          </p>
        </section>
      </div>
    </>
  );
}
