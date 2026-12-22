"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CreditCard, LockKeyhole, Truck } from "lucide-react";
import { useShop } from "@/components/shop/shop-provider";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { checkoutSchema, deliveryFeeFor } from "@/lib/checkout";
import { GOVERNORATES, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { localizeProductName } from "@/lib/i18n-catalog";
import type { TranslationKey } from "@/lib/i18n";
import { LAST_ORDER_KEY, type LastOrder } from "@/lib/last-order";
import { formatEGP } from "@/lib/utils";
import { placeOrder } from "@/app/(store)/checkout/actions";

const EMPTY = {
  full_name: "",
  phone: "",
  email: "",
  governorate: "",
  area: "",
  delivery_address: "",
  delivery_notes: "",
  gift_message: "",
  payment_method: "cash_on_delivery" as "cash_on_delivery" | "card",
};

const FIELD_ERROR_KEYS: Record<string, TranslationKey> = {
  items: "checkout.errorCart",
  full_name: "checkout.errorName",
  phone: "checkout.errorPhone",
  email: "checkout.errorEmail",
  governorate: "checkout.errorGovernorate",
  area: "checkout.errorArea",
  delivery_address: "checkout.errorAddress",
  payment_method: "checkout.errorPayment",
};

export function CheckoutForm() {
  const { hydrated, lines, subtotal, clearCart } = useShop();
  const { t, href, locale } = useLocale();
  const router = useRouter();
  const [values, setValues] = React.useState(EMPTY);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [pending, startTransition] = React.useTransition();

  const governorate = GOVERNORATES.find((row) => row.slug === values.governorate);
  const hasGovernorate = Boolean(governorate);
  const freeShipping = subtotal >= FREE_DELIVERY_THRESHOLD;
  const delivery = hasGovernorate
    ? freeShipping
      ? 0
      : deliveryFeeFor(values.governorate, subtotal)
    : null;
  const total = delivery === null ? null : subtotal + delivery;

  const setField = (name: keyof typeof EMPTY) => (next: string) => {
    setValues((prev) => ({ ...prev, [name]: next }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const setGovernorate = (next: string) => {
    setValues((prev) => ({ ...prev, governorate: next, area: "" }));
    setErrors((prev) => ({ ...prev, governorate: "", area: "" }));
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    const raw = {
      ...values,
      email: values.email || undefined,
      area: values.area || undefined,
      delivery_notes: values.delivery_notes || undefined,
      gift_message: values.gift_message || undefined,
      items: lines.map((line) => ({
        product_id: line.productId,
        quantity: line.quantity,
        personalization: Object.keys(line.personalization).length
          ? line.personalization
          : undefined,
      })),
    };

    const parsed = checkoutSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "");
        if (field === "items") {
          setServerError(t(FIELD_ERROR_KEYS.items));
        } else if (field && !next[field]) {
          next[field] = t(FIELD_ERROR_KEYS[field] ?? "checkout.errorGeneric");
        }
      }
      setErrors(next);
      return;
    }

    const whatsappWindow = window.open("about:blank", "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;

    startTransition(async () => {
      try {
        const result = await placeOrder({
          items: parsed.data.items,
          full_name: parsed.data.full_name,
          phone: parsed.data.phone,
          email: parsed.data.email || undefined,
          governorate: parsed.data.governorate,
          area: parsed.data.area || undefined,
          delivery_address: parsed.data.delivery_address,
          delivery_notes: parsed.data.delivery_notes || undefined,
          gift_message: parsed.data.gift_message || undefined,
          payment_method: parsed.data.payment_method,
          locale,
        });

        if (result.ok) {
          try {
            const record: LastOrder = {
              ...result.order,
              phone: parsed.data.phone,
              full_name: parsed.data.full_name,
              email: parsed.data.email || undefined,
              governorate: parsed.data.governorate,
              area: parsed.data.area || undefined,
              delivery_address: parsed.data.delivery_address,
              delivery_notes: parsed.data.delivery_notes || undefined,
              gift_message: parsed.data.gift_message || undefined,
              payment_method: parsed.data.payment_method,
              items: lines.map((line) => ({
                product_id: line.productId,
                slug: line.slug,
                name: line.name,
                price: line.price,
                quantity: line.quantity,
                personalization: line.personalization,
              })),
              whatsapp_url: result.whatsapp_url,
              created_at: new Date().toISOString(),
            };
            localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(record));
          } catch {
            /* private mode — confirmation will fall back to tracking */
          }

          if (whatsappWindow && !whatsappWindow.closed) {
            try {
              whatsappWindow.location.href = result.whatsapp_url;
            } catch {
              /* popup blocked or closed — confirmation shows the WhatsApp button */
            }
          }

          clearCart();
          router.push(href("/order/confirmation"));
        } else {
          if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
          setServerError(result.error);
        }
      } catch {
        if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
        setServerError(t("checkout.errorGeneric"));
      }
    });
  }

  if (hydrated && lines.length === 0) {
    return (
      <div className="rounded-card border border-border bg-surface p-10 text-center">
        <p className="text-sm text-muted-foreground">{t("checkout.empty")}</p>
        <Link
          href={href("/shop")}
          className="mt-4 inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary/90"
        >
          {t("checkout.browseGifts")}
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    );
  }

  const areas = governorate ? (locale === "ar" ? governorate.areasAr : governorate.areas) : [];

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
      <div className="space-y-8">
        <section className="rounded-card border border-border bg-surface p-6 shadow-hairline">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-foreground">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-extrabold text-white">1</span>
            {t("checkout.recipientDetails")}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label={t("checkout.fullName")} htmlFor="full_name" required error={errors.full_name} className="sm:col-span-2">
              <Input
                id="full_name"
                autoComplete="name"
                value={values.full_name}
                onChange={(e) => setField("full_name")(e.target.value)}
                invalid={Boolean(errors.full_name)}
                placeholder={t("checkout.fullNamePlaceholder")}
                disabled={pending}
              />
            </Field>
            <Field label={t("checkout.phone")} htmlFor="phone" required error={errors.phone} hint={t("checkout.phoneHint")}>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => setField("phone")(e.target.value)}
                invalid={Boolean(errors.phone)}
                placeholder={t("checkout.phonePlaceholder")}
                disabled={pending}
              />
            </Field>
            <Field label={t("checkout.email")} htmlFor="email" error={errors.email} hint={t("checkout.emailHint")}>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => setField("email")(e.target.value)}
                invalid={Boolean(errors.email)}
                placeholder={t("checkout.emailPlaceholder")}
                disabled={pending}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-card border border-border bg-surface p-6 shadow-hairline">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-foreground">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-extrabold text-white">2</span>
            {t("checkout.addressTitle")}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label={t("checkout.governorate")} htmlFor="governorate" required error={errors.governorate}>
              <Select
                id="governorate"
                value={values.governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                invalid={Boolean(errors.governorate)}
                disabled={pending}
              >
                <option value="">{t("checkout.chooseGovernorate")}</option>
                {GOVERNORATES.map((row) => (
                  <option key={row.slug} value={row.slug}>
                    {locale === "ar" ? row.nameAr : row.name} — {formatEGP(row.fee)}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("checkout.area")} htmlFor="area" error={errors.area} hint={t("checkout.areaHint")}>
              <Select
                id="area"
                value={values.area}
                onChange={(e) => setField("area")(e.target.value)}
                invalid={Boolean(errors.area)}
                disabled={pending || !governorate}
              >
                <option value="">
                  {governorate ? t("checkout.chooseArea") : t("checkout.chooseGovFirst")}
                </option>
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label={t("checkout.street")}
              htmlFor="delivery_address"
              required
              error={errors.delivery_address}
              className="sm:col-span-2"
            >
              <Textarea
                id="delivery_address"
                autoComplete="street-address"
                value={values.delivery_address}
                onChange={(e) => setField("delivery_address")(e.target.value)}
                invalid={Boolean(errors.delivery_address)}
                placeholder={t("checkout.streetPlaceholder")}
                disabled={pending}
              />
            </Field>
            <Field label={t("checkout.deliveryNotes")} htmlFor="delivery_notes" className="sm:col-span-2" hint={t("checkout.deliveryNotesHint")}>
              <Textarea
                id="delivery_notes"
                value={values.delivery_notes}
                onChange={(e) => setField("delivery_notes")(e.target.value)}
                placeholder={t("checkout.deliveryNotesPlaceholder")}
                disabled={pending}
              />
            </Field>
            {lines.some((line) => line.isCustomizable) ? (
              <Field label={t("checkout.giftMessage")} htmlFor="gift_message" className="sm:col-span-2">
                <Textarea
                  id="gift_message"
                  value={values.gift_message}
                  onChange={(e) => setField("gift_message")(e.target.value)}
                  placeholder={t("checkout.giftMessagePlaceholder")}
                  disabled={pending}
                  maxLength={500}
                />
              </Field>
            ) : null}
          </div>
        </section>

        <section className="rounded-card border border-border bg-surface p-6 shadow-hairline">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-foreground">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-extrabold text-white">3</span>
            {t("checkout.payment")}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <RadioCard
              name="payment_method"
              value="cash_on_delivery"
              checked={values.payment_method === "cash_on_delivery"}
              onChange={setField("payment_method")}
              icon={<Truck className="size-5" aria-hidden />}
              title={t("checkout.cod")}
              subtitle={t("checkout.codSub")}
            />
            <RadioCard
              name="payment_method"
              value="card"
              checked={values.payment_method === "card"}
              onChange={setField("payment_method")}
              icon={<CreditCard className="size-5" aria-hidden />}
              title={t("checkout.card")}
              subtitle={t("checkout.cardSub")}
            />
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <LockKeyhole className="size-3.5" aria-hidden />
            {t("checkout.secure")}
          </p>
        </section>
      </div>

      <aside className="rounded-card border border-border bg-surface p-6 shadow-hairline lg:sticky lg:top-32">
        <h2 className="text-base font-extrabold text-foreground">{t("checkout.summary")}</h2>
        <ul className="mt-4 space-y-3">
          {lines.map((line) => (
            <li key={line.key} className="flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 break-words text-muted-foreground">
                {localizeProductName(locale, line.slug, line.name)}{" "}
                <span className="text-foreground">× {line.quantity}</span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums">
                {formatEGP(line.price * line.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{t("checkout.subtotal")}</dt>
            <dd className="font-semibold tabular-nums">{formatEGP(subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{t("checkout.delivery")}</dt>
            <dd className="font-semibold tabular-nums">
              {delivery === null ? (
                <span className="text-xs font-medium text-muted-foreground">{t("checkout.selectGovernorate")}</span>
              ) : freeShipping ? (
                <span className="text-success">{t("common.free")}</span>
              ) : (
                formatEGP(delivery)
              )}
            </dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3">
            <dt className="font-bold text-foreground">{t("checkout.total")}</dt>
            <dd className="text-lg font-extrabold tabular-nums text-foreground">
              {total === null ? "—" : formatEGP(total)}
            </dd>
          </div>
        </dl>
        {!hasGovernorate ? (
          <p className="mt-3 text-xs text-muted-foreground">{t("checkout.selectGovHint")}</p>
        ) : !freeShipping ? (
          <p className="mt-3 text-xs text-muted-foreground">
            {t("checkout.freeUnlock", {
              amount: formatEGP(Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)),
            })}
          </p>
        ) : null}

        {serverError ? (
          <p role="alert" className="mt-4 rounded-md bg-destructive/10 px-3 py-2.5 text-xs font-medium text-destructive">
            {serverError}
          </p>
        ) : null}

        <Button type="submit" size="lg" className="mt-5 w-full" disabled={pending}>
          {pending ? t("checkout.placing") : t("checkout.placeOrder")}
          {!pending && <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />}
        </Button>
        <Link
          href={href("/cart")}
          className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden />
          {t("checkout.backToCart")}
        </Link>
      </aside>
    </form>
  );
}

function RadioCard({
  name,
  value,
  checked,
  onChange,
  icon,
  title,
  subtitle,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <label
      className={`relative flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors ${
        checked ? "border-primary bg-primary/5" : "border-border bg-surface hover:border-primary/40"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.value)}
        className="peer sr-only"
      />
      <span
        className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${
          checked ? "bg-primary text-white" : "bg-surface-muted text-muted-foreground"
        }`}
      >
        {checked ? <Check className="size-4" aria-hidden /> : icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold text-foreground">{title}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{subtitle}</span>
      </span>
    </label>
  );
}
