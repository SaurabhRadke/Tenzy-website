import Link from "next/link";
import { LuCloud, LuLogOut, LuSmartphone, LuUsers } from "react-icons/lu";

import { Logo } from "@/components/logo";

import { adminSignOut } from "./login/actions";

const TABS = [
  { href: "/admin", label: "Local app", icon: LuSmartphone },
  { href: "/admin/cloud", label: "Cloud", icon: LuCloud },
  { href: "/admin/users", label: "Cloud users", icon: LuUsers },
] as const;

export function AdminHeader({ email, role, current }: { email: string; role: string; current: (typeof TABS)[number]["href"] }) {
  return (
    <header className="admin-top">
      <div className="container">
        <div className="left">
          <Link href="/" aria-label="Tenzy home" className="brand-link">
            <Logo height={26} />
          </Link>
          <span className="admin-tag">Admin</span>
          <nav className="admin-tabs" aria-label="Admin sections">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} aria-current={t.href === current ? "page" : undefined}>
                <t.icon aria-hidden /> {t.label}
              </Link>
            ))}
          </nav>
        </div>
        <form action={adminSignOut} className="admin-user">
          <span className="who">
            <span className="av" aria-hidden>
              {(email || "?").slice(0, 1)}
            </span>
            <span>
              {email}
              <small>{role}</small>
            </span>
          </span>
          <button type="submit" className="btn btn-outline btn-sm">
            <LuLogOut aria-hidden /> Sign out
          </button>
        </form>
      </div>
    </header>
  );
}
