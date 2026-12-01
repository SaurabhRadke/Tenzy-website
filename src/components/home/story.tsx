import { Tx, TxScrub, TxWords } from "@/components/i18n/tx";

import { Phone, STORY_SCREENS } from "./phone-screens";

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

const STEPS = [
  {
    n: "01",
    title: "Draw your building",
    text: "Pick the property type, add floors and rooms, set beds and rent. The seat map builds itself, floor by floor.",
  },
  {
    n: "02",
    title: "Move tenants in",
    text: "Name, phone, Aadhaar photos, guardian, deposit and move-in date. Police verification status sits on the same profile.",
  },
  {
    n: "03",
    title: "Collect rent, remind in their language",
    text: "Mark full or part payments as they arrive. Anyone due gets a polite WhatsApp reminder in Hindi, Marathi or 12 other languages.",
  },
  {
    n: "04",
    title: "Split electricity fairly",
    text: "Photograph the sub-meter, enter the reading, and Tenzy divides the units between roommates by days stayed.",
  },
];

// The manifesto that lights up as it scrolls, then a pinned phone whose screen changes with each step.
export function Story() {
  return (
    <>
      <section className="section manifesto" aria-label="Why Tenzy">
        <div className="container">
          <TxScrub
            className="manifesto-text"
            s="Most owners still run their building from a notebook, a calculator and fifty WhatsApp chats. Tenzy puts every room, every tenant and every rupee in one place, on your phone, in your language."
          />
        </div>
      </section>

      <section className="section story" id="story" aria-labelledby="story-title" data-story data-active="0">
        <div className="container">
          <div className="section-head" data-reveal="words">
            <span className="eyebrow">
              <span className="dot" /> <Tx s="How it works" />
            </span>
            <h2 id="story-title">
              <TxWords s="From notebook to app in an evening." />
            </h2>
          </div>
          <div className="story-grid">
            <div className="story-stage" aria-hidden>
              <Phone className="story-phone">
                {STORY_SCREENS.map((Screen, i) => (
                  <div key={i} className="story-screen" data-screen={i}>
                    <Screen />
                  </div>
                ))}
              </Phone>
              <div className="story-dots">
                {STEPS.map((s, i) => (
                  <span key={s.n} data-dot={i} />
                ))}
              </div>
            </div>
            <ol className="story-steps">
              {STEPS.map((s, i) => (
                <li key={s.n} className="story-step" data-step={i} style={{ "--i": i } as Vars}>
                  <span className="story-n" aria-hidden>
                    {s.n}
                  </span>
                  <h3><Tx s={s.title} /></h3>
                  <p><Tx s={s.text} /></p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
