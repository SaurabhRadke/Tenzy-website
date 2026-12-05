import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/logo";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <Logo height={40} />
      <h1>We couldn’t find that page.</h1>
      <p>The link may be old, or the address has a typo.</p>
      <Link href="/" className="btn btn-primary btn-lg">
        Go to the home page
      </Link>
    </main>
  );
}
