import type { Metadata } from "next";
import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { BUDGET_TIERS, BRAND } from "@/lib/constants";
import { budgetLabel, formatGiftCount, getI18n, localePath, type Locale } from "@/lib/i18n";
import { localizeCategory, localizeTag } from "@/lib/i18n-catalog";
import { listCategories, type CategoryWithCount } from "@/lib/data/categories";
import { getFacetsByKind, type FacetTag } from "@/lib/data/tags";
import { listProducts, type ProductSort } from "@/lib/data/products";
import type { TagKind } from "@/lib/types";
import {
  activeChips,
  activeFilterCount,
  clearAllShopHref,
  parseShopParams,
  shopHref,
  shopParams,
} from "@/lib/shop-params";
import { ProductCard, ProductGrid } from "@/components/commerce/product-card";
import { FilterPanel } from "@/components/shop/filter-panel";
import { FiltersButton, SortSelect } from "@/components/shop/sort-select";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { DemoNotice } from "@/components/ui/demo-notice";
import { Section } from "@/components/ui/section";

export const instant = false;

interface ShopPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function headingFor(
  params: ReturnType<typeof parseShopParams>,
  locale: Locale,
  categories: CategoryWithCount[],
  facets: Record<TagKind, FacetTag[]>,
): string {
  const t = getI18n(locale).t;
  if (params.q) return t("shop.resultsFor", { query: params.q });
  if (params.budget) {
    const tier = BUDGET_TIERS.find((candidate) => candidate.slug === params.budget);
    return tier ? budgetLabel(locale, tier.slug) : t("shop.headingFallback");
  }
  if (params.category) {
    return categories.find((category) => category.slug === params.category)?.name ?? t("shop.allGifts");
  }
  for (const kind of ["recipient", "occasion", "vibe"] as const) {
    const slug = params[kind];
    if (!slug) continue;
    const match = facets[kind].find((tag) => tag.slug === slug);
    if (match) return match.name;
  }
  return t("shop.allGifts");
}

export async function shopMetadata(
  locale: Locale,
  searchParams: ShopPageProps["searchParams"],
): Promise<Metadata> {
  const params = parseShopParams(await searchParams);
  const [categories, facets] = await Promise.all([listCategories(), getFacetsByKind()]);
  const localizedCategories = categories.map((category) =>
    locale === "ar" ? { ...category, ...localizeCategory(locale, category) } : category,
  );
  const localizedFacets = {
    recipient: facets.recipient.map((tag) => localizeTag(locale, tag)),
    occasion: facets.occasion.map((tag) => localizeTag(locale, tag)),
    vibe: facets.vibe.map((tag) => localizeTag(locale, tag)),
    general: facets.general.map((tag) => localizeTag(locale, tag)),
  };
  const heading = headingFor(params, locale, localizedCategories, localizedFacets);
  const { t } = getI18n(locale);

  return {
    title:
      locale === "ar"
        ? { absolute: t("shop.metaTitle", { heading, name: BRAND.name }) }
        : t("shop.metaTitle", { heading, name: BRAND.name }),
    description: t("shop.metaDescription", { heading }),
    alternates: { canonical: localePath(locale, "/shop") },
  };
}

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  return shopMetadata("en", searchParams);
}

function sanitize(
  params: ReturnType<typeof parseShopParams>,
  categories: CategoryWithCount[],
  facets: Record<TagKind, FacetTag[]>,
): ReturnType<typeof parseShopParams> {
  const knownCategories = new Set(categories.map((category) => category.slug));
  const knownTags = new Set(
    [...facets.recipient, ...facets.occasion, ...facets.vibe].map((tag) => tag.slug),
  );
  const knownBudgets = new Set(BUDGET_TIERS.map((tier) => tier.slug));

  return {
    ...params,
    category: knownCategories.has(params.category) ? params.category : "",
    recipient: knownTags.has(params.recipient) ? params.recipient : "",
    occasion: knownTags.has(params.occasion) ? params.occasion : "",
    vibe: knownTags.has(params.vibe) ? params.vibe : "",
    budget: knownBudgets.has(params.budget) ? params.budget : "",
  };
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return <ShopContent locale="en" searchParams={searchParams} />;
}

export async function ShopContent({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: ShopPageProps["searchParams"];
}) {
  const { t, href } = getI18n(locale);
  const requested = parseShopParams(await searchParams);

  const [categoriesRaw, facetsRaw] = await Promise.all([listCategories(), getFacetsByKind()]);
  const params = sanitize(requested, categoriesRaw, facetsRaw);

  const result = await listProducts({
    locale,
    search: params.q || undefined,
    category: params.category || undefined,
    recipient: params.recipient || undefined,
    occasion: params.occasion || undefined,
    vibe: params.vibe || undefined,
    budget: params.budget || undefined,
    sort: params.sort as ProductSort,
    page: params.page,
  });

  const categories = categoriesRaw.map((category) => localizeCategory(locale, category));
  const facets: Record<TagKind, FacetTag[]> = {
    recipient: facetsRaw.recipient.map((tag) => localizeTag(locale, tag)),
    occasion: facetsRaw.occasion.map((tag) => localizeTag(locale, tag)),
    vibe: facetsRaw.vibe.map((tag) => localizeTag(locale, tag)),
    general: facetsRaw.general.map((tag) => localizeTag(locale, tag)),
  };

  const heading = headingFor(params, locale, categories, facets);
  const labels = {
    categories: Object.fromEntries(categories.map((category) => [category.slug, category.name])),
    tags: Object.fromEntries(
      [...facets.recipient, ...facets.occasion, ...facets.vibe].map((tag) => [tag.slug, tag.name]),
    ),
    budgets: Object.fromEntries(BUDGET_TIERS.map((tier) => [tier.slug, budgetLabel(locale, tier.slug)])),
  };
  const chips = activeChips(params, labels, locale);
  const activeCount = activeFilterCount(params);
  const clearHref = clearAllShopHref(locale);

  const hrefFor = (page: number) => shopHref(shopParams(params, { page }), locale);
  const panel = <FilterPanel params={params} categories={categories} facets={facets} />;

  return (
    <Section className="py-10 sm:py-12">
      <nav aria-label="Breadcrumb" className="eyebrow mb-4 text-muted-foreground">
        <Link href={href("/")} className="hover:text-primary">
          {t("common.home")}
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-foreground">{heading}</span>
      </nav>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-title font-extrabold tracking-tight">{heading}</h1>
          <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
            {result.total === 0
              ? t("shop.noMatches")
              : t(result.total === 1 ? "shop.countOne" : "shop.countMany", {
                  count:
                    locale === "ar" ? formatGiftCount(locale, result.total) : result.total,
                  page: result.page,
                  pageCount: result.pageCount,
                })}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <SortSelect value={params.sort} />
          </div>
          <div className="lg:hidden">
            <FiltersButton activeCount={activeCount} panel={panel} />
          </div>
        </div>
      </div>

      <DemoNotice locale={locale} className="mt-4" />

      {chips.length > 0 ? (
        <ul className="mt-5 flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <li key={chip.key}>
              <Link
                href={chip.href}
                className="inline-flex items-center gap-1.5 rounded-pill border border-primary/30 bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:border-primary/60"
              >
                {chip.label}
                <span aria-hidden>×</span>
                <span className="sr-only">{t("shop.removeFilter")}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={clearHref}
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:text-primary"
            >
              {t("shop.clearAll")}
            </Link>
          </li>
        </ul>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-card border border-border bg-surface p-5 shadow-hairline">
            <p className="eyebrow mb-5 text-muted-foreground">{t("shop.refine")}</p>
            {panel}
          </div>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
            <p className="text-sm text-muted-foreground">{t("shop.sort")}</p>
            <div className="min-w-52">
              <SortSelect value={params.sort} />
            </div>
          </div>

          {result.items.length > 0 ? (
            <>
              <ProductGrid cols={3}>
                {result.items.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    priority={index < 4}
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                ))}
              </ProductGrid>

              <Pagination
                page={result.page}
                pageCount={result.pageCount}
                hrefFor={hrefFor}
                className="mt-12"
                locale={locale}
              />
            </>
          ) : (
            <EmptyState
              icon={<PackageSearch className="size-7" aria-hidden />}
              title={t("shop.nothingTitle")}
              description={
                chips.length > 0 ? t("shop.nothingWithFilters") : t("shop.nothingNoFilters")
              }
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  {chips.length > 0 ? (
                    <Link
                      href={clearHref}
                      className="inline-flex h-11 items-center rounded-pill border border-border-strong px-5 text-sm font-bold transition-colors hover:border-foreground/30"
                    >
                      {t("shop.clearFilters")}
                    </Link>
                  ) : null}
                  <Link
                    href={href("/gift-finder")}
                    className="inline-flex h-11 items-center rounded-pill bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-hover"
                  >
                    {t("shop.tryFinder")}
                  </Link>
                </div>
              }
            />
          )}
        </div>
      </div>
    </Section>
  );
}
