import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowRight, LuCalendar, LuClock } from "react-icons/lu";

import type { ContentPage } from "@/lib/content";
import type { FaqItem } from "@/lib/faq-data";
import { launched } from "@/lib/launch";
import { ORG_REF, WEBSITE_REF } from "@/lib/seo";
import { site } from "@/lib/site";

import { Breadcrumbs } from "./breadcrumbs";
import { FaqSection } from "./faq-section";
import { JsonLd } from "./json-ld";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Long-form guide layout: breadcrumbs, title, dates, table of contents, body, and a quiet app call to action.
export type Source = { label: string; href: string };

// quickAnswer: two or three sentences that answer the guide's main question on their own (shown first, marked as speakable).
// faqs: related questions with answers written out under each heading. sources: official pages the facts come from.
export function Article({
  page,
  toc,
  quickAnswer,
  faqs,
  sources,
  children,
}: {
  page: ContentPage;
  toc: { id: string; label: string }[];
  quickAnswer: string;
  faqs: FaqItem[];
  sources?: Source[];
  children: ReactNode;
}) {
  const fullToc = [
    ...toc,
    ...(faqs.length ? [{ id: "faq", label: "Common questions" }] : []),
    ...(sources?.length ? [{ id: "sources", label: "Sources" }] : []),
  ];
  return (
    <article className="article">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: page.title,
          description: page.description,
          datePublished: page.updated,
          dateModified: page.updated,
          inLanguage: "en-IN",
          articleSection: "Guides",
          isPartOf: WEBSITE_REF,
          speakable: { "@type": "SpeakableSpecification", cssSelector: [".article-head h1", ".quick-answer"] },
          mainEntityOfPage: `${site.url}${page.href}`,
          image: `${site.url}/brand/tenzy-og.png`,
          author: { "@type": "Organization", name: `${site.name} team`, url: `${site.url}/about` },
          publisher: ORG_REF,
        }}
      />
      <header className="article-head container">
        <Breadcrumbs items={[{ name: "Guides", href: "/guides" }, { name: page.title.split(":")[0], href: page.href }]} />
        <h1>{page.title}</h1>
        <p className="lede">{page.description}</p>
        <div className="article-meta">
          <span>
            <LuCalendar aria-hidden /> Updated {fmt(page.updated)}
          </span>
          {page.readMinutes && (
            <span>
              <LuClock aria-hidden /> {page.readMinutes} min read
            </span>
          )}
          <span>
            By the <Link href="/about">{site.name} team</Link>
          </span>
        </div>
      </header>
      <div className="container article-grid">
        <aside className="toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            {fullToc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ol>
        </aside>
        <div className="article-body prose">
          <p className="quick-answer">
            <strong>Quick answer: </strong>
            {quickAnswer}
          </p>
          {children}
          <FaqSection faqs={faqs} />
          {sources && sources.length > 0 && (
            <section className="sources" aria-labelledby="sources">
              <h2 id="sources">Sources</h2>
              <ul>
                {sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} rel="noopener">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <aside className="article-cta">
            <div>
              <strong>Keep all of this in one app</strong>
              <p>
                {site.name} tracks rooms, tenants, ID papers, rent and electricity for you, offline and in 14 Indian
                languages.
              </p>
            </div>
            <Link href={launched ? "/#download" : "/#waitlist"} className="btn btn-primary">
              {launched ? `Get ${site.name}` : "Join the waitlist"} <LuArrowRight aria-hidden />
            </Link>
          </aside>
          <p className="article-note">
            This guide is general information, not legal or tax advice. Rules differ by state and change over time;
            check with your local authority or a professional for your case.
          </p>
        </div>
      </div>
    </article>
  );
}
