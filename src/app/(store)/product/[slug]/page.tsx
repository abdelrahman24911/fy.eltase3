import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/lib/constants";
import { getI18n, localePath, type Locale } from "@/lib/i18n";
import {
  localizeCategory,
  localizeProduct,
  localizeProductSummary,
  localizeTag,
} from "@/lib/i18n-catalog";
import { getProductBySlug } from "@/lib/data/products";
import { ProductCard, ProductGrid } from "@/components/commerce/product-card";
import { BuyBox } from "@/components/commerce/buy-box";
import { ProductGallery } from "@/components/commerce/product-gallery";
import { Price } from "@/components/commerce/price";
import { DemoNotice } from "@/components/ui/demo-notice";
import { Section, SectionHeading } from "@/components/ui/section";

export const instant = false;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function productMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const raw = await getProductBySlug(slug);
  if (!raw) notFound();

  const product = localizeProduct(locale, raw);
  const description =
    product.short_description ??
    `${product.description.slice(0, 160)}${product.description.length > 160 ? "…" : ""}`;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: localePath(locale, `/product/${product.slug}`),
    },
    openGraph: {
      title: `${product.name} · ${BRAND.name}`,
      description,
      type: "website",
    },
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  return productMetadata(slug, "en");
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  return <ProductContent slug={slug} locale="en" />;
}

export async function ProductContent({ slug, locale }: { slug: string; locale: Locale }) {
  const { t, href } = getI18n(locale);
  const raw = await getProductBySlug(slug);
  if (!raw) notFound();

  const product = localizeProduct(locale, raw);
  const breadcrumb = product.categories[0]
    ? localizeCategory(locale, product.categories[0])
    : undefined;
  const tags = product.tags.map((tag) => localizeTag(locale, tag));
  const related = product.related.map((item) => localizeProductSummary(locale, item));

  const details = [
    { title: t("product.howArrivesTitle"), body: t("product.howArrivesBody") },
    { title: t("product.deliveryTitle"), body: t("product.deliveryBody") },
    { title: t("product.returnsTitle"), body: t("product.returnsBody") },
  ];

  return (
    <Section className="py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="eyebrow mb-6 flex flex-wrap items-center gap-2 text-muted-foreground">
        <Link href={href("/")} className="hover:text-primary">
          {t("common.home")}
        </Link>
        <span aria-hidden>/</span>
        <Link href={href("/shop")} className="hover:text-primary">
          {t("product.shopCrumb")}
        </Link>
        {breadcrumb ? (
          <>
            <span aria-hidden>/</span>
            <Link href={href(`/shop?category=${breadcrumb.slug}`)} className="hover:text-primary">
              {breadcrumb.name}
            </Link>
          </>
        ) : null}
        <span aria-hidden>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <ProductGallery images={product.images} name={product.name} slug={product.slug} />
        </div>

        <div>
          {breadcrumb ? <p className="eyebrow text-primary">{breadcrumb.name}</p> : null}
          <h1 className="mt-2 text-title font-extrabold tracking-tight">{product.name}</h1>

          {product.sku ? (
            <p className="mt-3 text-xs text-muted-foreground">{t("product.sku", { sku: product.sku })}</p>
          ) : null}

          <Price className="mt-5" value={product.price} compareAt={product.compare_at_price} size="lg" />

          {product.short_description ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {product.short_description}
            </p>
          ) : null}

          <BuyBox
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              compare_at_price: product.compare_at_price,
              stock_quantity: product.stock_quantity,
              low_stock_threshold: product.low_stock_threshold,
              is_customizable: product.is_customizable,
              primary_image_path: product.images[0]?.storage_path ?? null,
              options: product.options,
            }}
          />

          <DemoNotice locale={locale} className="mt-6" />
        </div>
      </div>

      <div className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight">{t("product.whatsInside")}</h2>
          <p className="mt-4 max-w-prose whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {tags.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link
                  key={tag.id}
                  href={href(
                    tag.kind === "recipient"
                      ? `/shop?recipient=${tag.slug}`
                      : tag.kind === "occasion"
                        ? `/shop?occasion=${tag.slug}`
                        : `/shop?vibe=${tag.slug}`,
                  )}
                  className="rounded-pill border border-border bg-surface px-3.5 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          {details.map((item) => (
            <div key={item.title} className="rounded-card border border-border bg-surface p-5 shadow-hairline">
              <h3 className="text-sm font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      {related.length > 0 ? (
        <div className="mt-16 border-t border-border pt-12">
          <SectionHeading
            eyebrow={t("product.goesWellEyebrow")}
            title={t("product.youMayLike")}
            action={{ href: href("/shop"), label: t("product.shopEverything") }}
          />
          <ProductGrid>
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </ProductGrid>
        </div>
      ) : null}
    </Section>
  );
}
