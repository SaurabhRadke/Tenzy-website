import { Fragment, type CSSProperties } from "react";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

// Splits a line into masked words that rise one after another (hero, section titles).
// Screen readers and search engines still read the whole sentence as normal text.
export function SplitWords({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className ? `split ${className}` : "split"}>
      {/* The space sits between the masks, not inside them: a trailing space inside an inline-block is dropped. */}
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-mask">
            <span className="split-word" style={{ "--i": start + i } as Vars}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

// A paragraph whose words light up from dim to full as it scrolls past (needs data-scrub on a parent or itself).
export function ScrubText({ text, as: Tag = "p", className }: { text: string; as?: "p" | "h2"; className?: string }) {
  const words = text.split(" ");
  return (
    <Tag className={className ? `scrub ${className}` : "scrub"} data-scrub style={{ "--n": words.length } as Vars}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as Vars}>
          {w}
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
