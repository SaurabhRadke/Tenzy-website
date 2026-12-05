import type { Metadata } from "next";
import { LuSmartphone } from "react-icons/lu";

import { GetAppButton } from "@/components/get-app";
import { PageHero } from "@/components/page-parts";
import { launched } from "@/lib/launch";
import { cloudEnabled } from "@/lib/features";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// https://tenzy.in/app/... links open the Tenzy app when it is installed (App Links / Universal Links).
// Without the app, the phone lands here instead.
export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/app",
  title: "Open in the app",
  description: "This link opens in the Tenzy app.",
  noindex: true,
});

export default function OpenInAppPage() {
  return (
    <>
      <PageHero
        icon={LuSmartphone}
        title={
          <>
            This link opens <span className="soft-text">in the {site.name} app.</span>
          </>
        }
        lede={
          launched
            ? `Install ${site.name} to continue. It's free${cloudEnabled ? ` for up to ${site.cloud.freePropertyLimit} properties` : ""} and works offline.`
            : `${site.name} hasn't launched yet. Join the waitlist and we'll tell you when you can install it.`
        }
      />
      <div className="container" style={{ padding: "48px 24px 96px" }}>
        <GetAppButton tag={{ source: "website", medium: "app-link", campaign: "open-in-app" }} label="Get it on Google Play" />
      </div>
    </>
  );
}
