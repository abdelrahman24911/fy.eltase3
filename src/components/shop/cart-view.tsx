"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { useShop } from "@/components/shop/shop-provider";
import { useLocale } from "@/components/locale-provider";
import { ProductImage } from "@/components/commerce/product-image";
import { Quantity } from "@/components/commerce/quantity";
import { Button } from "@/components/ui/button";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import {
  localizePersonalizationEntry,
  localizeProductName,
} from "@/lib/i18n-catalog";
import { formatEGP } from "@/lib/utils";

export function CartView() {
  const { t, href, locale } = useLocale();
  const { hydrated, lines, subtotal, count, setQuantity, removeLine } = useShop();
  const router = useRouter();
  const displayName = (line: { slug: string; name: string }) =>
    localizeProductName(locale, line.slug, line.name);

  const freeRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  if (!hydrated) {
    return <div className="h-40 animate-pulse rounded-card bg-surface-muted" aria-hidden />;
  }

  if (lines.length === 0) {
    return (
      <div className="py-16">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
      <div className="min-w-0">
        <ul className="divide-y divide-border">
          {lines.map((line, index) => {
            const name = displayName(line);
            return (
            <li key={line.key} className="flex gap-4 py-5 sm:gap-5">
              <Link
                href={href(`/product/${line.slug}`)}
                className="shrink-0 overflow-hidden rounded-card border border-border bg-surface"
                aria-label={t("cart.viewProduct", { name })}
              >
                <ProductImage
                  path={line.imageUrl}
                  slug={line.slug}
                  alt={name}
                  caption={name}
                  sizes="96px"
                  priority={index < 4}
                  className="size-20 sm:size-24"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={href(`/product/${line.slug}`)}
                      className="text-sm font-bold leading-snug text-foreground hover:text-primary sm:text-[15px]"
                    >
                      {name}
                    </Link>
                    <p className="mt-1 text-xs font-semibold tabular-nums">
                      {formatEGP(line.price)}
                    </p>
                    {line.isCustomizable && Object.keys(line.personalization).length > 0 ? (
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {Object.entries(line.personalization).map(([key, value]) => {
                          const [label, displayValue] = localizePersonalizationEntry(locale, key, value);
                          return (
                          <li
                            key={key}
                            className="rounded-pill border border-border bg-surface-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                          >
                            {label}: <span className="font-semibold text-foreground">{displayValue}</span>
                          </li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(line.key)}
                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
                    aria-label={t("cart.removeItem", { name })}
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <Quantity
                    value={line.quantity}
                    onChange={(next) => setQuantity(line.key, next)}
                    max={Math.max(1, line.maxStock)}
                    min={1}
                    size="sm"
                  />
                  <p className="text-sm font-bold tabular-nums text-foreground">
                    {formatEGP(line.price * line.quantity)}
                  </p>
                </div>
              </div>
            </li>
            );
          })}
        </ul>
      </div>

      <aside className="rounded-card border border-border bg-surface p-6 shadow-hairline lg:sticky lg:top-32">
        <h2 className="text-base font-extrabold text-foreground">{t("cart.summary")}</h2>
        {freeRemaining > 0 ? (
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">
              {t("cart.addForFree", { amount: formatEGP(freeRemaining) })}
            </p>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-muted"
              role="progressbar"
              aria-valuenow={freeProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t("cart.progressAria")}
            >
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${freeProgress}%` }}
              />
            </div>
          </div>
        ) : (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-pill bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
            {t("cart.freeUnlocked")}
          </p>
        )}

        <dl className="mt-5 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">
              {count === 1 ? t("cart.itemsOne") : t("cart.items", { count })}
            </dt>
            <dd className="font-semibold tabular-nums">{formatEGP(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{t("cart.delivery")}</dt>
            <dd className="font-semibold tabular-nums">
              {freeRemaining > 0 ? t("cart.atCheckout") : t("common.free")}
            </dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3">
            <dt className="font-bold text-foreground">{t("cart.total")}</dt>
            <dd className="text-lg font-extrabold tabular-nums text-foreground">
              {formatEGP(subtotal)}
            </dd>
          </div>
        </dl>

        <Button
          className="mt-5 w-full"
          size="lg"
          onClick={() => router.push(href("/checkout"))}
        >
          {t("cart.continueCheckout")}
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </Button>
        <Link
          href={href("/shop")}
          className="mt-3 block text-center text-xs font-semibold text-primary hover:underline"
        >
          {t("cart.keepShopping")}
        </Link>
      </aside>
    </div>
  );
}

function EmptyCart() {
  const { t, href } = useLocale();
  return (
    <div className="mx-auto max-w-md text-center">
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-surface-muted">
        <ShoppingBag className="size-7 text-muted-foreground" aria-hidden />
      </div>
      <h2 className="mt-5 text-xl font-extrabold text-foreground">{t("cart.emptyTitle")}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t("cart.emptyDescription")}</p>
      <Link
        href={href("/shop")}
        className="mt-6 inline-flex items-center gap-2 rounded-pill bg-primary px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90"
      >
        {t("cart.startShopping")}
        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
      </Link>
      <p className="mt-6 text-xs text-muted-foreground">
        {t("cart.freeOverNote", { amount: formatEGP(FREE_DELIVERY_THRESHOLD) })}
      </p>
    </div>
  );
}
