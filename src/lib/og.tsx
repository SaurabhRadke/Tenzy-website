import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import type { ContentPage } from "./content";
import { site } from "./site";

// Share image for a page, made at build time: the page's own title on the site's zinc background,
// so a link pasted into WhatsApp or LinkedIn says what the page is about.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

const ICON = readFile(join(process.cwd(), "public/brand/tenzy-icon-192.png"), "base64");
export type OgText = { title: string; description: string; label: string };

const KIND_LABEL: Record<ContentPage["kind"], string> = { guide: "Guide for owners", tool: "Free tool" };

export function contentOgImage(page: ContentPage) {
  return pageOgImage({ title: page.title, description: page.description, label: KIND_LABEL[page.kind] });
}

export async function pageOgImage(page: OgText) {
  const icon = `data:image/png;base64,${await ICON}`;
  const host = new URL(site.url).host;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#09090b",
          color: "#fafafa",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
          <img src={icon} width={64} height={64} alt="" style={{ borderRadius: 16 }} />
          <span style={{ fontSize: 34, fontWeight: 700 }}>{site.name}</span>
          <span
            style={{
              marginLeft: 12,
              padding: "8px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.18)",
              color: "#8bbad9",
              fontSize: 24,
            }}
          >
            {page.label}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: page.title.length > 60 ? 60 : 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {page.title}
          </div>
          <div style={{ fontSize: 28, color: "#a1a1aa", lineHeight: 1.4 }}>{page.description}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#71717a" }}>
          <span>{host}</span>
          <span>Rent and tenant manager · 14 Indian languages</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
