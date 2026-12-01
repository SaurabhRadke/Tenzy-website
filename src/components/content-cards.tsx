import { Tx } from "@/components/i18n/tx";
import Link from "next/link";
import { LuArrowUpRight, LuBookOpen, LuCalculator } from "react-icons/lu";

import type { ContentPage } from "@/lib/content";

export function ContentCards({ items }: { items: ContentPage[] }) {
  return (
    <div className="content-cards">
      {items.map((p) => (
        <Link key={p.href} href={p.href} className="content-card">
          <span className="tile-icon accent">{p.kind === "tool" ? <LuCalculator aria-hidden /> : <LuBookOpen aria-hidden />}</span>
          <h3><Tx s={p.title} /></h3>
          <p><Tx s={p.description} /></p>
          <span className="content-card-foot">
            <Tx s={p.kind === "tool" ? "Free tool" : `${p.readMinutes} min read`} />
            <LuArrowUpRight aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
