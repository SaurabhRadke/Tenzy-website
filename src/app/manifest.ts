import type { MetadataRoute } from "next";

import { launched } from "@/lib/launch";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    lang: "en-IN",
    categories: ["business", "productivity", "finance"],
    // Lets Chrome on Android tell the site whether the Tenzy app is already installed (getInstalledRelatedApps).
    related_applications: launched
      ? [{ platform: "play", url: "https://play.google.com/store/apps/details?id=app.tenzy", id: "app.tenzy" }]
      : [],
    prefer_related_applications: false,
    icons: [
      { src: "/brand/tenzy-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/tenzy-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/tenzy-icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
