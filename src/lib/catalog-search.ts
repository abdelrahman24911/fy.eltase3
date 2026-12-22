import type { Locale } from "@/lib/i18n";
import { localizeProductSummary } from "@/lib/i18n-catalog";
import type { ProductSummary } from "@/lib/types";

type SearchableProduct = Pick<
  ProductSummary,
  "slug" | "name" | "short_description" | "description" | "categories"
> &
  Partial<Pick<ProductSummary, "tags">>;

export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u0640\u064b-\u065f\u0670]/g, "")
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchesCatalogSearch(
  locale: Locale,
  product: SearchableProduct,
  query: string,
): boolean {
  const term = normalizeSearchText(query);
  if (!term) return true;

  const localized = localizeProductSummary(locale, product);
  const fields: (string | null | undefined)[] = [
    product.name,
    product.short_description,
    product.description,
    localized.name,
    localized.short_description,
    localized.description,
  ];

  for (const category of [...product.categories, ...localized.categories]) {
    fields.push(category.name, category.description);
  }

  return fields.some((field) => field && normalizeSearchText(field).includes(term));
}
