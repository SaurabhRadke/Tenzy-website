import { StoreBadges } from "@/components/get-app";
import { T, TWords } from "@/components/i18n/t";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { launched } from "@/lib/launch";

// Closing section. Before launch it collects early-access sign-ups (#waitlist); after launch it shows the store badges.
export function Download({ source = "home" }: { source?: string }) {
  return (
    <section className="section download" id="download" aria-labelledby="download-title">
      {!launched && <span id="waitlist" className="anchor" aria-hidden />}
      <div className="container">
        <div className="cta-band cta-v3" data-reveal>
          <div className="cta-copy" data-reveal="words">
            <h2 id="download-title">
              <TWords k="dlTitle" />
            </h2>
            <p>
              <T k={launched ? "dlLive" : "dlSoon"} />
            </p>
            <StoreBadges tag={{ source: "website", medium: "organic", campaign: "home-download" }} />
          </div>
          {!launched && (
            <div className="cta-form">
              <WaitlistForm source={source} />
            </div>
          )}
        </div>
      </div>
      <p className="outro" aria-hidden data-parallax="-0.06">
        Every room. Every rupee.
      </p>
    </section>
  );
}
