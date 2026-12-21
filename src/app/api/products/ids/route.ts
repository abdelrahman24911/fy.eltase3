import { NextResponse } from "next/server";
import { getProductsByIds } from "@/lib/data/products";
import { isLocale, type Locale } from "@/lib/i18n";
import { localizeProductSummary } from "@/lib/i18n-catalog";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const ids = url.searchParams.getAll("id").slice(0, 30);
  if (ids.length === 0) return NextResponse.json({ items: [] });

  const rawLocale = url.searchParams.get("locale") ?? "en";
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";

  try {
    const items = await getProductsByIds(ids);
    return NextResponse.json({
      items: items.map((item) => localizeProductSummary(locale, item)),
    });
  } catch {
    return NextResponse.json({ items: [] }, { status: 502 });
  }
}
