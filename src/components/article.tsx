import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowRight, LuCalendar, LuClock } from "react-icons/lu";

import type { ContentPage } from "@/lib/content";
import { launched } from "@/lib/launch";
import { site } from "@/lib/site";

import { Breadcrumbs } from "./breadcrumbs";
import { JsonLd } from "./json-ld";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Long-form guide layout: breadcrumbs, title, dates, table of contents, body, and a quiet app call to action.
export function Article({ page, toc, children }: { page: ContentPage; toc: { id: string; label: string }[]; children: ReactNode }) {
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
          mainEntityOfPage: `${site.url}${page.href}`,
          image: `${site.url}/brand/tenzy-og.png`,
          author: { "@type": "Organization", name: `${site.name} team`, url: `${site.url}/about` },
          publisher: { "@id": `${site.url}/#org` },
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
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ol>
        </aside>
        <div className="article-body prose">
          {children}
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
