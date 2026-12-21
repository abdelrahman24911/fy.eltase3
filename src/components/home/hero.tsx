"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PackageCheck, ShieldCheck, Gift, Truck } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { formatEGP } from "@/lib/utils";
import type { ProductSummary } from "@/lib/types";
import { useLocale } from "@/components/locale-provider";
import { ProductImage } from "@/components/commerce/product-image";

export function Hero({ featured }: { featured: ProductSummary[] }) {
  const { t, href } = useLocale();
  const [lead, ...rest] = featured;
  const stacked = rest.slice(0, 2);
  const trust = [
    { icon: Truck, label: t("hero.trust1") },
    { icon: ShieldCheck, label: t("hero.trust2") },
    { icon: Gift, label: t("hero.trust3") },
    { icon: PackageCheck, label: t("hero.trust4") },
  ];

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_85%_-10%,var(--color-primary-soft)_0%,transparent_60%),radial-gradient(60%_50%_at_0%_110%,var(--color-accent-soft)_0%,transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-brand-pink/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -start-20 size-72 rounded-full bg-brand-blue/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Image
              src="/logo_vector.svg"
              alt={BRAND.name}
              width={585}
              height={284}
              preload
              unoptimized
              className="h-14 w-auto sm:h-16"
            />
            <span className="inline-flex items-center gap-2 rounded-pill border border-brand-pink/25 bg-surface/85 px-4 py-2 text-sm font-bold text-brand-pink shadow-hairline backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              {t("hero.tagline")}
            </span>
          </div>

          <h1 className="mt-6 text-display font-black tracking-tight text-foreground">
            {t("hero.title1")}
            <span className="block text-primary">{t("hero.title2")}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("hero.description")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={href("/shop")}
              className="group inline-flex h-13 items-center gap-2 rounded-pill bg-primary px-7 text-base font-bold text-white shadow-card transition-colors hover:bg-primary-hover"
            >
              {t("hero.shopAll")}
              <ArrowRight
                className="size-5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href={href("/gift-finder")}
              className="inline-flex h-13 items-center gap-2 rounded-pill border border-border-strong bg-surface px-7 text-base font-bold text-foreground transition-colors hover:border-foreground/30 hover:bg-surface-muted"
            >
              <Gift className="size-5 text-primary" aria-hidden />
              {t("hero.findGift")}
            </Link>
          </div>

          <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6">
            {trust.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-start gap-2.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-brand-gold" aria-hidden />
                <dd className="text-[13px] font-semibold leading-snug text-muted-foreground">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:h-[540px] lg:grid-cols-[1.2fr_0.8fr] lg:grid-rows-2">
            {lead ? (
              <Link
                href={href(`/product/${lead.slug}`)}
                className="group relative col-span-2 aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-card transition-shadow hover:shadow-pop sm:aspect-[5/4] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:h-full"
              >
                <div className="absolute inset-0">
                  <ProductImage
                    path={lead.images[0]?.storage_path ?? null}
                    slug={lead.slug}
                    alt={lead.name}
                    caption={lead.name}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                    className="size-full"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 pt-20 sm:p-6 sm:pt-24">
                  <p className="eyebrow text-brand-gold">{t("hero.bestSeller")}</p>
                  <h3 className="mt-1.5 line-clamp-2 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    {lead.name}
                  </h3>
                  <p className="mt-2 text-sm font-bold tabular-nums text-white/90">
                    {formatEGP(lead.price)}
                  </p>
                </div>
              </Link>
            ) : null}

            {stacked.map((product) => (
              <Link
                key={product.id}
                href={href(`/product/${product.slug}`)}
                className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-hairline transition-shadow hover:shadow-card lg:aspect-auto lg:h-full"
              >
                <div className="absolute inset-0">
                  <ProductImage
                    path={product.images[0]?.storage_path ?? null}
                    slug={product.slug}
                    alt={product.name}
                    caption={product.name}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    priority
                    className="size-full"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 pt-14 sm:p-5 sm:pt-16">
                  <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-white">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold tabular-nums text-white/90">
                    {formatEGP(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
