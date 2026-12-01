import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";

import { site } from "@/lib/site";

import { JsonLd } from "./json-ld";

export type Crumb = { name: string; href: string };

// Visible trail plus BreadcrumbList structured data (helps Google show "tenzy.in › Guides › …").
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="crumbs">
        <ol>
          {all.map((c, i) => (
            <li key={c.href}>
              {i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              {i < all.length - 1 && <LuChevronRight aria-hidden />}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.href === "/" ? "" : c.href}` })),
        }}
      />
    </>
  );
}
