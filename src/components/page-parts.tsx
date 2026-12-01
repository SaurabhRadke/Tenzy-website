import type { ReactNode } from "react";
import type { IconType } from "react-icons";

// Hero band at the top of inner pages.
export function PageHero({
  icon: Icon,
  title,
  lede,
  meta,
}: {
  icon: IconType;
  title: ReactNode;
  lede?: ReactNode;
  meta?: { icon: IconType; label: ReactNode }[];
}) {
  return (
    <section className="page-hero">
      <div className="container hero-in">
        <span className="page-hero-icon">
          <Icon aria-hidden />
        </span>
        <h1>{title}</h1>
        {lede && <p>{lede}</p>}
        {meta && (
          <div className="meta">
            {meta.map((m, i) => (
              <span key={i} className="pill">
                <m.icon aria-hidden /> {m.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export type LegalItem = { id: string; title: string; icon: IconType; body: ReactNode; highlight?: boolean };

// Sticky contents on the left, numbered section cards on the right.
export function LegalDoc({ items, before }: { items: LegalItem[]; before?: ReactNode }) {
  return (
    <div className="container legal">
      <aside className="toc" aria-label="On this page">
        <p>On this page</p>
        <ol>
          {items.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </aside>
      <div className="legal-body">
        {before}
        {items.map((s, i) => (
          <section key={s.id} id={s.id} className={s.highlight ? "legal-section highlight" : "legal-section"} aria-labelledby={`${s.id}-h`}>
            <header>
              <span className="num">
                <s.icon aria-hidden />
              </span>
              <h2 id={`${s.id}-h`}>
                <small>Section {i + 1}</small>
                {s.title}
              </h2>
            </header>
            <div className="prose">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
