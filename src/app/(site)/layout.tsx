import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { launched } from "@/lib/launch";

import "./motion.css";
import "./home.css";

// Public pages: sticky header that hides on scroll down, content, footer. template.tsx adds scroll motion.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader launched={launched} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
