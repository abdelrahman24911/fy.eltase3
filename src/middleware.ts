import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { localePath, normalizeIndexPath } from "@/lib/i18n";

const ARABIC_STATIC_PATHS = new Set([
  "about",
  "account",
  "cart",
  "checkout",
  "contact",
  "faq",
  "gift-finder",
  "login",
  "privacy",
  "returns",
  "shipping",
  "shop",
  "signup",
  "terms",
  "track",
  "wishlist",
]);

const PRODUCT_PATH = /^\/product\/([^/]+)$/;
const productCache = new Map<string, { exists: boolean; expiresAt: number }>();

function notFoundResponse(request: NextRequest, locale: "en" | "ar") {
  return NextResponse.rewrite(new URL(`/api/not-found?locale=${locale}`, request.url));
}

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
  const rawPlainPath = isArabic ? pathname.slice(3) || "/" : pathname;
  const plainPath = rawPlainPath.length > 1 ? rawPlainPath.replace(/\/+$/, "") || "/" : rawPlainPath;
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

  const segments = plainPath.split("/").filter(Boolean);
  const productMatch = plainPath.match(PRODUCT_PATH);

  if (isArabic) {
    const isKnownPath =
      plainPath === "/" ||
      (segments.length === 1 && ARABIC_STATIC_PATHS.has(segments[0])) ||
      (segments.length === 2 && segments[0] === "order" && segments[1] === "confirmation") ||
      Boolean(productMatch);

    if (!isKnownPath) return notFoundResponse(request, "ar");
  }

  const isPrefetch =
    request.headers.get("next-router-prefetch") === "1" ||
    request.headers.get("next-router-segment-prefetch") === "1";

  if (productMatch && !isPrefetch && productMatch[1]) {
    let slug: string | null = null;
    try {
      slug = decodeURIComponent(productMatch[1]);
    } catch {
      return notFoundResponse(request, locale);
    }

    const cached = productCache.get(slug);
    let exists = cached && cached.expiresAt > Date.now() ? cached.exists : null;

    if (exists === null) {
      const { data, error } = await supabase
        .from("products")
        .select("id")
        .eq("slug", slug)
        .limit(1);

      if (!error) {
        exists = (data?.length ?? 0) > 0;
        if (productCache.size > 500) productCache.clear();
        productCache.set(slug, {
          exists,
          expiresAt: Date.now() + (exists ? 5 * 60_000 : 15_000),
        });
      }
    }

    if (exists === false) return notFoundResponse(request, locale);
  }

  return response;
}

export default updateSession;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
