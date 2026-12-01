import Link from "next/link";
import { LuArrowDown, LuArrowRight, LuCheck, LuMessageCircle, LuWifiOff } from "react-icons/lu";

import { GetAppButton, launchStatus } from "@/components/get-app";
import { T, TWords } from "@/components/i18n/t";
import { Tx } from "@/components/i18n/tx";
import { cloudEnabled } from "@/lib/features";
import { site } from "@/lib/site";

import { HomeScreen, Phone } from "./phone-screens";

// Above the fold: the promise in three lines that rise word by word, and the app's home screen drifting on scroll.
export function Hero() {
  const status = launchStatus();
  return (
    <section className="hero hero-v3" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow hero-in">
            <span className={status.live ? "dot" : "dot dot-pulse"} /> {status.text}
          </span>
          <h1 id="hero-title" data-reveal="words">
            <TWords k="hero1" />
            <br />
            <TWords k="hero2" start={2} />
            <br />
            <TWords k="hero3" start={4} className="soft" />
          </h1>
          <p className="hero-lede" data-reveal style={{ "--d": 3 } as React.CSSProperties}>
            <T k="heroLede" />
          </p>
          <div className="hero-actions" data-reveal style={{ "--d": 4 } as React.CSSProperties}>
            <GetAppButton tag={{ source: "website", medium: "organic", campaign: "home-hero" }} />
            {cloudEnabled && (
              <Link href="/pricing" className="btn btn-outline btn-lg magnetic">
              <T k="seePricing" /> <LuArrowRight aria-hidden />
            </Link>
            )}
          </div>
          <ul className="hero-note" data-reveal style={{ "--d": 5 } as React.CSSProperties}>
            <li>
              <LuCheck aria-hidden /> {cloudEnabled ? <T k="free" vars={{ n: site.cloud.freePropertyLimit }} /> : <Tx s="Free to use" />}
            </li>
            <li>
              <LuCheck aria-hidden /> <T k="noAccount" />
            </li>
            <li>
              <LuCheck aria-hidden /> <T k="offline" />
            </li>
          </ul>
        </div>

        <div className="device-stage hero-in delay-2" aria-hidden>
          <div data-parallax="0.08">
            <Phone>
              <HomeScreen />
            </Phone>
          </div>
          <div dir="ltr" className="float-card fc-1" data-parallax="0.22">
            <LuMessageCircle style={{ color: "var(--ok)" }} />
            <div>
              Reminder sent
              <small>WhatsApp, in Marathi</small>
            </div>
          </div>
          <div dir="ltr" className="float-card fc-2" data-parallax="-0.14">
            <LuWifiOff style={{ color: "var(--accent)" }} />
            <div>
              Saved offline
              <small>No internet needed</small>
            </div>
          </div>
        </div>
      </div>
      <a href="#story" className="scroll-cue" aria-label="Scroll to see how it works">
        <LuArrowDown aria-hidden />
      </a>
    </section>
  );
}
