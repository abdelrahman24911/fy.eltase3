"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, PackageCheck, Receipt } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { LAST_ORDER_KEY, type LastOrder } from "@/lib/last-order";
import { formatEGP } from "@/lib/utils";

let cachedRaw: string | null | undefined;
let cachedValue: LastOrder | null = null;

function readLastOrder(): LastOrder | null {
  let raw: string | null;
  try {
    raw = localStorage.getItem(LAST_ORDER_KEY);
  } catch {
    return null;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  cachedValue = null;
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<LastOrder>;
      if (parsed.order_number) cachedValue = parsed as LastOrder;
    } catch {
      cachedValue = null;
    }
  }
  return cachedValue;
}

function subscribeNoop() {
  return () => {};
}

export function ConfirmationView() {
  const { t, href } = useLocale();
  const order = React.useSyncExternalStore(
    subscribeNoop,
    readLastOrder,
    () => null,
  );

  if (!order) {
    return (
      <div className="mx-auto max-w-md rounded-card border border-border bg-surface p-8 text-center shadow-hairline">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-surface-muted">
          <PackageCheck className="size-7 text-muted-foreground" aria-hidden />
        </div>
        <h2 className="mt-4 text-lg font-extrabold text-foreground">{t("confirmation.emptyTitle")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t("confirmation.emptyDescription")}</p>
        <Link
          href={href("/shop")}
          className="mt-6 inline-flex items-center justify-center rounded-pill bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary/90"
        >
          {t("confirmation.keepShopping")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-card border border-border bg-surface p-8 text-center shadow-hairline">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-9" aria-hidden />
        </div>
        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground">
          {t("confirmation.placedTitle")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t("confirmation.placedDescription", { phone: order.phone })}
        </p>

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t("confirmation.orderNumber")}
        </p>
        <p className="mt-1 text-3xl font-extrabold tracking-tight text-primary">
          {order.order_number}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{t("confirmation.keepNumber")}</p>

        <dl className="mx-auto mt-6 max-w-xs space-y-2.5 border-t border-border pt-5 text-start text-sm">
          <div className="flex justify-between">
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <Receipt className="size-4" aria-hidden /> {t("confirmation.subtotal")}
            </dt>
            <dd className="font-semibold tabular-nums">{formatEGP(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{t("confirmation.delivery")}</dt>
            <dd className="font-semibold tabular-nums">
              {order.delivery_fee === 0 ? t("common.free") : formatEGP(order.delivery_fee)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3">
            <dt className="font-bold text-foreground">{t("confirmation.total")}</dt>
            <dd className="text-lg font-extrabold tabular-nums text-foreground">
              {formatEGP(order.total)}
            </dd>
          </div>
        </dl>

        <p className="mt-6 rounded-md bg-surface-muted px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {order.total <= 0
            ? t("confirmation.nothingToPay")
            : order.payment_method === "card"
              ? t("confirmation.payByCard", { amount: formatEGP(order.total) })
              : t("confirmation.payOnDelivery", { amount: formatEGP(order.total) })}
        </p>

        {order.whatsapp_url ? (
          <div className="mt-6">
            <a
              href={order.whatsapp_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-pill bg-primary px-8 py-3 text-sm font-bold text-white hover:bg-primary/90"
            >
              <MessageCircle className="size-4" aria-hidden />
              {t("confirmation.sendWhatsApp")}
            </a>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {t("confirmation.whatsAppHint")}
            </p>
          </div>
        ) : null}

        <Link
          href={href("/shop")}
          className={
            order.whatsapp_url
              ? "mt-4 inline-flex items-center justify-center rounded-pill border border-border-strong px-8 py-3 text-sm font-bold text-foreground transition-colors hover:border-foreground/30"
              : "mt-6 inline-flex items-center justify-center rounded-pill bg-primary px-8 py-3 text-sm font-bold text-white hover:bg-primary/90"
          }
        >
          {t("confirmation.continue")}
        </Link>
      </div>
    </div>
  );
}
