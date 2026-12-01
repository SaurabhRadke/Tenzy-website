import { LuArrowRight, LuBellRing, LuMonitor } from "react-icons/lu";
import { SiAppstore, SiGoogleplay } from "react-icons/si";

import { HomeLink } from "@/components/i18n/home-link";
import { T } from "@/components/i18n/t";
import { desktopDownloadUrl, launched } from "@/lib/launch";
import { site, storeLinks } from "@/lib/site";

type Tag = { source: string; medium?: string; campaign: string };

// The main "get the app" button. Before launch it points to the early-access list instead of the store.
export function GetAppButton({
  tag,
  size = "lg",
  label,
}: {
  tag?: Tag;
  size?: "lg" | "md";
  label?: React.ReactNode;
}) {
  const cls = `btn btn-primary magnetic ${size === "lg" ? "btn-lg" : ""}`;
  if (!launched) {
    return (
      <HomeLink href="/#waitlist" className={cls}>
        <LuBellRing aria-hidden /> <T k="joinCta" /> <LuArrowRight aria-hidden />
      </HomeLink>
    );
  }
  return (
    <a href={storeLinks(tag).play} className={cls} rel="noopener">
      <SiGoogleplay aria-hidden /> {label ?? <T k="playCta" />}
    </a>
  );
}

// Store badges: live links after launch, quiet "coming soon" badges before.
export function StoreBadges({ tag }: { tag?: Tag }) {
  const store = storeLinks(tag);
  const play = launched ? (
    <a href={store.play} className="store-btn" rel="noopener">
      <SiGoogleplay aria-hidden />
      <span>
        <small>Get it on</small>
        Google Play
      </span>
    </a>
  ) : (
    <span className="store-btn is-soon" aria-disabled="true">
      <SiGoogleplay aria-hidden />
      <span>
        <small><T k="soon" /></small>
        Google Play
      </span>
    </span>
  );
  return (
    <div className="store-badges">
      {play}
      {launched && store.appStore ? (
        <a href={store.appStore} className="store-btn" rel="noopener">
          <SiAppstore aria-hidden />
          <span>
            <small>Download on the</small>
            App Store
          </span>
        </a>
      ) : (
        <span className="store-btn is-soon" aria-disabled="true">
          <SiAppstore aria-hidden />
          <span>
            <small><T k="soon" /></small>
            App Store
          </span>
        </span>
      )}
      {desktopDownloadUrl ? (
        <a href={desktopDownloadUrl} className="store-btn" rel="noopener">
          <LuMonitor aria-hidden />
          <span>
            <small>Download for</small>
            Desktop
          </span>
        </a>
      ) : (
        <span className="store-btn is-soon" aria-disabled="true">
          <LuMonitor aria-hidden />
          <span>
            <small><T k="soon" /></small>
            <T k="desktopApp" />
          </span>
        </span>
      )}
    </div>
  );
}

/** Status line for the hero eyebrow. */
export function launchStatus() {
  const vars = { n: site.languages.length };
  return { live: launched, text: <T k={launched ? "statusLive" : "statusSoon"} vars={vars} /> };
}
