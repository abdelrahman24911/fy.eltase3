import { NextResponse } from "next/server";
import { BRAND } from "@/lib/constants";
import { getI18n, isLocale, type Locale } from "@/lib/i18n";

const COLORS = {
  background: "#fbf7f4",
  surface: "#ffffff",
  foreground: "#1f1a1c",
  muted: "#786c69",
  border: "#e8ded6",
  primary: "#b4234f",
};

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function GET(request: Request) {
  const rawLocale = new URL(request.url).searchParams.get("locale") ?? "ar";
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ar";
  const { t } = getI18n(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const homeHref = locale === "ar" ? "/ar" : "/";
  const shopHref = locale === "ar" ? "/ar/shop" : "/shop";
  const pageTitle =
    locale === "ar"
      ? `${t("notFound.eyebrow")} · ${BRAND.name}`
      : "Page not found · FL Tase3";
  const html = `<!DOCTYPE html>
<html lang="${locale}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(pageTitle)}</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:${COLORS.background};color:${COLORS.foreground};font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;text-align:center}
main{max-width:640px}
.code{margin:0;font-size:clamp(5rem,18vw,9rem);font-weight:900;line-height:1;letter-spacing:-.05em;color:rgba(180,35,79,.22)}
.eyebrow{margin:8px 0 0;font-size:12px;font-weight:700;letter-spacing:.18em;color:${COLORS.primary}}
h1{margin:12px auto 0;max-width:34rem;font-size:clamp(1.8rem,5vw,2.75rem);font-weight:800;line-height:${locale === "ar" ? 1.4 : 1.2}}
p{margin:16px auto 0;max-width:28rem;font-size:1rem;line-height:1.75;color:${COLORS.muted}}
.actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:32px}
a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;border-radius:999px;font-size:14px;font-weight:700;text-decoration:none;transition:background-color .2s ease,color .2s ease,border-color .2s ease}
a.primary{background:${COLORS.primary};color:#fff}
a.primary:hover{background:#97193f}
a.secondary{border:1px solid ${COLORS.border};background:${COLORS.surface};color:${COLORS.foreground}}
a.secondary:hover{border-color:${COLORS.primary};color:${COLORS.primary}}
</style>
</head>
<body>
<main>
<p class="code">${escapeHtml(t("notFound.code"))}</p>
<p class="eyebrow">${escapeHtml(t("notFound.eyebrow"))}</p>
<h1>${escapeHtml(t("notFound.title"))}</h1>
<p>${escapeHtml(t("notFound.description"))}</p>
<div class="actions">
<a class="primary" href="${homeHref}">${escapeHtml(t("notFound.home"))}</a>
<a class="secondary" href="${shopHref}">${escapeHtml(t("notFound.shop"))}</a>
</div>
</main>
</body>
</html>`;

  return new NextResponse(html, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
