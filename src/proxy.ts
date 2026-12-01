import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Runs before /admin, /account and the sign-in pages: refreshes the Supabase session cookie and keeps
// signed-out visitors out of private pages. Pages still check access themselves; this is only the first gate.
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet, headers) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // getClaims() verifies the token (and refreshes it when needed). Nothing may run between creating the
  // client and this call, or sessions can drop at random.
  const { data } = await supabase.auth.getClaims();
  const signedIn = !!data?.claims?.sub && !data.claims.is_anonymous;
  const path = request.nextUrl.pathname;

  const toLogin = (pathname: string) => {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    url.search = pathname === "/login" ? `?next=${encodeURIComponent(path)}` : "";
    return NextResponse.redirect(url);
  };

  if (!signedIn && path.startsWith("/admin") && path !== "/admin/login") return toLogin("/admin/login");
  if (!signedIn && path.startsWith("/account")) return toLogin("/login");
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*", "/login", "/signup", "/forgot-password"],
};
