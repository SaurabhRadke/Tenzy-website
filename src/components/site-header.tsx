"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LuBadgeIndianRupee,
  LuBookOpen,
  LuCalculator,
  LuLayoutGrid,
  LuMenu,
  LuShieldCheck,
  LuUserRound,
  LuX,
} from "react-icons/lu";

import { cloudEnabled } from "@/lib/features";

import { HomeLink } from "./i18n/home-link";
import { LanguageSwitcher } from "./i18n/language-switcher";
import { T } from "./i18n/t";
import { Tx } from "./i18n/tx";
import { Logo } from "./logo";

const links = [
  { href: "/#features", label: "features" as const, icon: LuLayoutGrid },
  { href: "/#privacy", label: "yourData" as const, icon: LuShieldCheck },
  ...(cloudEnabled ? [{ href: "/pricing", label: "pricing" as const, icon: LuBadgeIndianRupee }] : []),
  { href: "/guides", label: "guides" as const, icon: LuBookOpen },
  { href: "/tools", label: "tools" as const, icon: LuCalculator },
];

export function SiteHeader({ launched }: { launched: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#main" className="skip-link">
        <Tx s="Skip to content" />
      </a>
      <header className="site-header">
        <div className="container">
          <HomeLink href="/" className="brand-link" aria-label="Tenzy home" onClick={() => setOpen(false)}>
            <Logo height={28} priority />
          </HomeLink>
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <HomeLink key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                <T k={l.label} />
              </HomeLink>
            ))}
          </nav>
          <div className="nav-cta">
            <span className="lang-desktop">
              <LanguageSwitcher />
            </span>
            {cloudEnabled && (
              <Link href="/account" className="btn btn-ghost btn-sm hide-sm">
              <T k="signIn" />
            </Link>
            )}
            <HomeLink href={launched ? "/#download" : "/#waitlist"} className="btn btn-primary btn-sm">
              <T k={launched ? "getApp" : "joinNav"} />
            </HomeLink>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <LuX /> : <LuMenu />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {links.map((l) => (
            <HomeLink key={l.href} href={l.href} onClick={() => setOpen(false)}>
              <l.icon aria-hidden /> <T k={l.label} />
            </HomeLink>
          ))}
          <LanguageSwitcher />
          {cloudEnabled && (
            <Link href="/account" onClick={() => setOpen(false)}>
            <LuUserRound aria-hidden /> <T k="signInCloud" />
          </Link>
          )}
        </nav>
      )}
    </>
  );
}
