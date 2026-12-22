import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { localePath, normalizeIndexPath } from "@/lib/i18n";

/**
 * Session refresh + storefront route protection.
 * Runs before every route and keeps the Supabase auth cookie fresh.
 */
export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const normalizedPath = normalizeIndexPath(pathname);
  if (normalizedPath !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = normalizedPath;
    return NextResponse.redirect(url, 308);
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const cookie of cookiesToSet) request.cookies.set(cookie.name, cookie.value);
          response = NextResponse.next({ request });
          for (const cookie of cookiesToSet) {
            response.cookies.set(cookie.name, cookie.value, cookie.options);
          }
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const locale = isArabic ? "ar" : "en";
  const plainPath = isArabic ? pathname.slice(3) || "/" : pathname;
  const isProtected = plainPath === "/account" || plainPath.startsWith("/account/");
  const isAuthPage = plainPath === "/login" || plainPath === "/signup";

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = localePath(locale, "/login");
    url.search = "";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (user && isAuthPage) {
    const url = request.nextUrl.clone();
    url.pathname = localePath(locale, "/account");
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}

export default updateSession;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
