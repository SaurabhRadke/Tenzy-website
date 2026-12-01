import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";

import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/site";
import "./globals.css";

// Outfit, the same typeface as the app (self-hosted by next/font, no request to Google at runtime).
const outfit = Outfit({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-sans" });

const JS_CLASS_SCRIPT = "document.documentElement.classList.add('js')";

const title = `${site.name} – PG, Hostel & Rent Management App for India`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  category: "business",
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_IN",
    images: [{ url: "/brand/tenzy-og.png", width: 1200, height: 630, alt: `${site.name} – rent and tenant manager` }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/brand/tenzy-og.png"] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Search Console / Bing Webmaster ownership, set in the environment once the properties exist.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  // Safari shows its "Open in app / Get" banner once the iOS app exists.
  ...(site.appStoreId ? { itunes: { appId: site.appStoreId } } : {}),
  appleWebApp: { title: site.name, statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script adds the "js" class before React hydrates.
    <html lang="en-IN" className={outfit.variable} suppressHydrationWarning>
      <head>
        {/* Marks the page as scripted before first paint, so scroll animations start hidden instead of flashing.
            Without JavaScript (or for crawlers that don't run it) every element stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: JS_CLASS_SCRIPT }} />
      </head>
      <body>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
