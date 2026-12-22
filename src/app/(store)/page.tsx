import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, PackageCheck, Sparkles, Timer, Wallet } from "lucide-react";
import { BUDGET_TIERS, BRAND } from "@/lib/constants";
import { getI18n, formatGiftCount, budgetLabel, localePath, type Locale } from "@/lib/i18n";
import { localizeCategory, localizeProduct, localizeTag } from "@/lib/i18n-catalog";
import { formatEGP } from "@/lib/utils";
import { getBestSellers, getBudgetProducts, getFeaturedProducts, getHeroProducts } from "@/lib/data/products";
import { listCategories } from "@/lib/data/categories";
import { getFacetsByKind } from "@/lib/data/tags";
import { Hero } from "@/components/home/hero";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { ProductCard, ProductGrid } from "@/components/commerce/product-card";
import { Section, SectionHeading } from "@/components/ui/section";

export function homeMetadata(locale: Locale): Metadata {
  const { t } = getI18n(locale);
  return {
    title: { absolute: t("home.metaTitle", { name: BRAND.name }) },
    description: t("home.metaDescription"),
    alternates: { canonical: localePath(locale, "/") },
  };
}

export const metadata: Metadata = homeMetadata("en");

export default function HomePage() {
  return <HomeContent locale="en" />;
}

export async function HomeContent({ locale }: { locale: Locale }) {
  const { t, href } = getI18n(locale);
  const [bestSellersRaw, featuredRaw, heroRaw, categoriesRaw, budgetsRaw, facetsRaw] = await Promise.all([
    getBestSellers(8),
    getFeaturedProducts(8),
    getHeroProducts(),
    listCategories(),
    getBudgetProducts(),
    getFacetsByKind(),
  ]);

  const bestSellers = bestSellersRaw.map((p) => localizeProduct(locale, p));
  const featured = featuredRaw.map((p) => localizeProduct(locale, p));
  const heroProducts = heroRaw.map((p) => localizeProduct(locale, p));
  const categories = categoriesRaw.map((c) => localizeCategory(locale, c));
  const facets = {
    recipient: facetsRaw.recipient.map((tag) => localizeTag(locale, tag)),
    occasion: facetsRaw.occasion.map((tag) => localizeTag(locale, tag)),
    vibe: facetsRaw.vibe.map((tag) => localizeTag(locale, tag)),
  };

  const budgetRows = BUDGET_TIERS.map((tier) => {
    const products = (budgetsRaw[tier.slug] ?? []).map((p) => localizeProduct(locale, p));
    return {
      ...tier,
      label: budgetLabel(locale, tier.slug),
      products,
      cheapest: products[0]?.price ?? null,
    };
  });

  const pillars = [
    { icon: PackageCheck, title: t("home.pillar1Title"), text: t("home.pillar1Text") },
    { icon: Timer, title: t("home.pillar2Title"), text: t("home.pillar2Text") },
    { icon: Wallet, title: t("home.pillar3Title"), text: t("home.pillar3Text") },
    { icon: Sparkles, title: t("home.pillar4Title"), text: t("home.pillar4Text") },
  ];

  return (
    <>
      <Hero featured={heroProducts} />

      <Section className="py-12 sm:py-14">
        <SectionHeading
          eyebrow={t("home.momentsEyebrow")}
          title={t("home.momentsTitle")}
          description={t("home.momentsDescription")}
          action={{ href: href("/shop"), label: t("home.seeEverything") }}
        />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={href(`/shop?category=${category.slug}`)}
                className="group flex h-full flex-col justify-between gap-6 rounded-card border border-border bg-surface p-5 shadow-hairline transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
              >
                <div>
                  <span className="text-2xl" aria-hidden>
                    {categoryEmoji(category.slug)}
                  </span>
                  <h3 className="mt-3 text-base font-bold leading-snug transition-colors group-hover:text-primary">
                    {category.name}
                  </h3>
                  {category.description ? (
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                  ) : null}
                </div>
                <p className="eyebrow text-muted-foreground">
                  {category.product_count}{" "}
                  {category.product_count === 1 ? t("home.giftOne") : t("home.giftsMany")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow={t("home.favouritesEyebrow")}
          title={t("home.favouritesTitle")}
          description={t("home.favouritesDescription")}
          action={{ href: href("/shop?sort=best-selling"), label: t("home.shopFavourites") }}
        />
        <ProductGrid>
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </ProductGrid>
      </Section>

      <GiftFinderBand locale={locale} recipients={facets.recipient.slice(0, 5)} occasions={facets.occasion.slice(0, 5)} />

      <Section>
        <SectionHeading
          eyebrow={t("home.budgetEyebrow")}
          title={t("home.budgetTitle")}
          description={t("home.budgetDescription")}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {budgetRows.map((tier) => (
            <Link
              key={tier.slug}
              href={href(`/shop?budget=${tier.slug}`)}
              className="group flex flex-col justify-between gap-5 rounded-card border border-border bg-surface p-5 shadow-hairline transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-card"
            >
              <div>
                <p className="text-xl font-extrabold tracking-tight text-foreground">{tier.label}</p>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {tier.cheapest != null
                    ? t("home.pickFrom", {
                        count:
                          locale === "ar"
                            ? formatGiftCount(locale, tier.products.length)
                            : tier.products.length,
                        label: tier.products.length === 1 ? t("home.pickOne") : t("home.picksMany"),
                        price: formatEGP(tier.cheapest),
                      })
                    : t("home.freshPicks")}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                {t("common.browse")}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow={t("home.newEyebrow")}
          title={t("home.newTitle")}
          action={{ href: href("/shop?sort=newest"), label: t("home.shopNew") }}
        />
        <ProductGrid>
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-accent">{t("home.whyEyebrow")}</p>
            <h2 className="mt-2.5 text-title font-extrabold tracking-tight text-white">
              {t("home.whyTitle")}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">
              {t("home.whyDescription")}
            </p>
            <Link
              href={href("/about")}
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-white"
            >
              {t("home.readStory")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>

          <dl className="grid gap-6 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-card border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.07]"
              >
                <span className="grid size-10 place-items-center rounded-pill bg-accent/15 text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <dt className="mt-4 text-base font-bold text-white">{title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/65">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <SectionHeading
            eyebrow={t("home.newsletterEyebrow")}
            title={t("home.newsletterTitle")}
            description={t("home.newsletterDescription")}
            className="mb-0"
          />
          <NewsletterForm />
        </div>
      </Section>

      <section className="border-t border-border bg-primary-soft">
        <div className="container-page flex flex-col items-center gap-5 py-14 text-center">
          <p className="eyebrow text-primary">{t("home.decideEyebrow")}</p>
          <h2 className="max-w-2xl text-title font-extrabold tracking-tight text-foreground">
            {t("home.decideTitle")}
          </h2>
          <Link
            href={href("/gift-finder")}
            className="inline-flex h-13 items-center gap-2 rounded-pill bg-primary px-7 text-base font-bold text-white shadow-card transition-colors hover:bg-primary-hover"
          >
            {t("home.startFinder")}
            <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}

function GiftFinderBand({
  locale,
  recipients,
  occasions,
}: {
  locale: Locale;
  recipients: { name: string; slug: string; product_count: number }[];
  occasions: { name: string; slug: string; product_count: number }[];
}) {
  const { t, href } = getI18n(locale);
  const steps = [
    { n: "01", title: t("home.finderStep1Title"), text: t("home.finderStep1Text") },
    { n: "02", title: t("home.finderStep2Title"), text: t("home.finderStep2Text") },
    { n: "03", title: t("home.finderStep3Title"), text: t("home.finderStep3Text") },
  ];

  return (
    <Section>
      <SectionHeading
        eyebrow={t("home.finderEyebrow")}
        title={t("home.finderTitle")}
        description={t("home.finderDescription")}
        action={{ href: href("/gift-finder"), label: t("home.finderStart") }}
      />

      <ol className="grid gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <li key={step.n} className="rounded-card border border-border bg-surface p-6 shadow-hairline">
            <span className="text-3xl font-black tracking-tighter text-primary/25" aria-hidden>
              {step.n}
            </span>
            <h3 className="mt-4 text-base font-bold">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap gap-2">
        {[...recipients, ...occasions].slice(0, 8).map((tag) => (
          <Link
            key={`${tag.slug}-${tag.name}`}
            href={href(`/gift-finder?tag=${tag.slug}`)}
            className="rounded-pill border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
          >
            {tag.name}
            <span className="ms-2 text-xs text-muted-foreground/70">{tag.product_count}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

function categoryEmoji(slug: string): string {
  const map: Record<string, string> = {
    "ramadan-2027": "\u{1F3EE}",
    winter: "\u{2615}",
    disney: "\u{2728}",
    stitch: "\u{1F9F8}",
    zootopia: "\u{1F430}",
    frozen: "\u{2744}",
    "thermal-mugs": "\u{1F375}",
    "boxes-hampers": "\u{1F381}",
    personalized: "\u270F",
  };
  return map[slug] ?? "\u{1F381}";
}
