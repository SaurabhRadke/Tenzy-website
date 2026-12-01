import { createServerClient } from "@supabase/ssr";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { connection } from "next/server";

import { env } from "@/lib/env";

// Supabase client for Server Components, Server Actions and Route Handlers. It uses the anon key with the
// visitor's own session cookie, so every query runs under row-level security as that user.
// The service-role key is never used by this website.
export async function createClient() {
  // Supabase reads the clock to check token expiry. Wait for a real request first, or prerendering fails on Date.now().
  await connection();
  const cookieStore = await cookies();
  return createServerClient(env.supabaseUrl, env.supabaseKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component, where cookies are read-only. proxy.ts refreshes the session.
        }
      },
    },
  });
}

// A client with no session at all (webhooks). It can only call what the anon role is granted.
export function createAnonClient() {
  return createPlainClient(env.supabaseUrl, env.supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export type AdminRole = "owner" | "viewer";

type Claims = { sub?: string; is_anonymous?: boolean; email?: string; phone?: string; aal?: string };

// Verified claims of the signed-in user. getClaims() checks the JWT; getSession() alone must never be trusted.
async function claims() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const c = (error ? null : data?.claims) as Claims | null;
  return { supabase, claims: c?.sub && !c.is_anonymous ? c : null };
}

/** Admin session state: none, signed in but needs the second factor, or fully in (aal2). */
export async function getAdminSession() {
  const { supabase, claims: c } = await claims();
  if (!c?.sub) return { state: "signed_out" as const, supabase };
  const { data: role, error } = await supabase.rpc("my_admin_role");
  if (error) {
    console.error("my_admin_role failed", error.message);
    return { state: "signed_out" as const, supabase };
  }
  if (role !== "owner" && role !== "viewer") return { state: "not_admin" as const, supabase };
  if (c.aal !== "aal2") return { state: "needs_mfa" as const, supabase, role: role as AdminRole };
  return { state: "ok" as const, supabase, role: role as AdminRole, userId: c.sub, email: c.email ?? "" };
}

// The signed-in admin with MFA done, or null.
export async function getAdmin() {
  const s = await getAdminSession();
  if (s.state !== "ok") return null;
  return { supabase: s.supabase, userId: s.userId, email: s.email, role: s.role };
}

// The signed-in Tenzy Cloud customer (phone account), or null.
export async function getCustomer() {
  const { supabase, claims: c } = await claims();
  if (!c?.sub) return null;
  return { supabase, userId: c.sub, phone: c.phone ?? "", email: c.email ?? "" };
}
