import type { Metadata } from "next";

import { homePath, LANGUAGES, type Lang } from "./i18n/languages";
import { site } from "./site";

// Next merges metadata shallowly: a page that sets `openGraph` replaces the layout's whole object, so the share
// image, site name and locale disappear. Every public page builds its metadata here so nothing is dropped.

export const OG_IMAGE = { url: "/brand/tenzy-og.png", width: 1200, height: 630, alt: `${site.name} – rent and tenant manager`, type: "image/png" };

/** Every language version of the home page, for hreflang. */
export const HOME_LANGUAGES: Record<string, string> = {
  ...Object.fromEntries(LANGUAGES.map((l) => [`${l.code}-IN`, homePath(l.code)])),
  "x-default": "/",
};

type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Use the title as-is, without the " · Tenzy" suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  locale?: `${Lang}_IN`;
  languages?: Record<string, string>;
  /** The segment has its own opengraph-image file; leave the image tags to it. */
  ownImage?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

export function pageMetadata(p: PageMeta): Metadata {
  const shareTitle = p.absoluteTitle ? p.title : `${p.title} · ${site.name}`;
  const images = p.ownImage ? undefined : [OG_IMAGE];
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: p.path, ...(p.languages ? { languages: p.languages } : {}) },
    openGraph: {
      type: p.type ?? "website",
      url: p.path,
      siteName: site.name,
      locale: p.locale ?? "en_IN",
      // The other languages this page exists in, for Facebook and WhatsApp.
      ...(p.languages
        ? { alternateLocale: LANGUAGES.map((l) => `${l.code}_IN`).filter((l) => l !== (p.locale ?? "en_IN")) }
        : {}),
      title: shareTitle,
      description: p.description,
      ...(images ? { images } : {}),
      ...(p.type === "article" ? { publishedTime: p.publishedTime, modifiedTime: p.modifiedTime ?? p.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: p.description,
      ...(images ? { images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }] } : {}),
    },
    ...(p.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

// The full Organization and WebSite entries live on the home page. Crawlers read one page at a time, so other pages
// repeat the name and address next to the shared @id instead of pointing at something they cannot see.
export const ORG_REF = {
  "@type": "Organization",
  "@id": `${site.url}/#org`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/tenzy-icon-512.png`,
};
export const WEBSITE_REF = { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url };

/** Structured data for a plain page (About, Contact): a typed WebPage tied to the site-wide Organization and WebSite. */
export function pageSchema(p: { type: "AboutPage" | "ContactPage" | "WebPage"; path: string; name: string; description: string }) {
  const url = `${site.url}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@type": p.type,
    "@id": `${url}/#webpage`,
    url,
    name: p.name,
    description: p.description,
    inLanguage: "en-IN",
    isPartOf: WEBSITE_REF,
    about: ORG_REF,
    publisher: ORG_REF,
  };
}

/** Structured data for an index page (Guides, Tools): a CollectionPage that lists what is on it, in order. */
export function collectionSchema(p: { path: string; name: string; description: string; items: { href: string; title: string }[] }) {
  const url = `${site.url}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}/#webpage`,
    url,
    name: p.name,
    description: p.description,
    inLanguage: "en-IN",
    isPartOf: WEBSITE_REF,
    publisher: ORG_REF,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: p.items.map((item, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}${item.href}`, name: item.title })),
    },
  };
}

/** Structured data for a free browser tool. */
export function toolSchema(page: { title: string; description: string; href: string }, applicationCategory: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: page.title,
    description: page.description,
    url: `${site.url}${page.href}`,
    applicationCategory,
    operatingSystem: "Any",
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: ORG_REF,
  };
}
