import { GOVERNORATES, ORDER_WHATSAPP_NUMBER } from "@/lib/constants";
import { getI18n, type Locale } from "@/lib/i18n";
import { formatEGP } from "@/lib/utils";

export interface WhatsAppOrderItem {
  name: string;
  quantity: number;
  unitPrice: number;
  personalization?: Record<string, string>;
}

export interface WhatsAppOrderPayload {
  orderNumber: string;
  fullName: string;
  phone: string;
  email?: string;
  governorate: string;
  area?: string;
  address: string;
  notes?: string;
  giftMessage?: string;
  paymentMethod: "cash_on_delivery" | "card";
  items: WhatsAppOrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  locale?: Locale;
}

/** Digits-only destination number for wa.me links. */
export function orderWhatsAppNumber(): string {
  return ORDER_WHATSAPP_NUMBER.replace(/\D/g, "");
}

export function buildOrderWhatsAppMessage(payload: WhatsAppOrderPayload): string {
  const locale = payload.locale ?? "en";
  const { t } = getI18n(locale);
  const governorate = GOVERNORATES.find((row) => row.slug === payload.governorate);
  const governorateName = governorate
    ? locale === "ar"
      ? governorate.nameAr
      : governorate.name
    : payload.governorate;
  const paymentLabel =
    payload.paymentMethod === "card" ? t("checkout.card") : t("checkout.cod");

  const lines: string[] = [t("order.whatsappTitle", { number: payload.orderNumber })];
  const addField = (label: string, value?: string) => {
    const trimmed = value?.trim();
    if (trimmed) lines.push(`${label}: ${trimmed}`);
  };

  addField(t("checkout.fullName"), payload.fullName);
  addField(t("checkout.phone"), payload.phone);
  addField(t("checkout.email"), payload.email);
  addField(t("checkout.governorate"), governorateName);
  addField(t("checkout.area"), payload.area);
  addField(t("checkout.street"), payload.address);
  addField(t("checkout.deliveryNotes"), payload.notes);
  addField(t("checkout.payment"), paymentLabel);

  lines.push(`${t("order.whatsappItems")}:`);
  for (const item of payload.items) {
    lines.push(
      `• ${item.name} × ${item.quantity} — ${formatEGP(item.unitPrice * item.quantity)}`,
    );
    for (const [key, value] of Object.entries(item.personalization ?? {})) {
      const trimmedKey = key.trim();
      const trimmedValue = value.trim();
      if (trimmedValue) lines.push(`  ${trimmedKey}: ${trimmedValue}`);
    }
  }

  addField(t("order.whatsappGiftMessage"), payload.giftMessage);

  lines.push(`${t("checkout.subtotal")}: ${formatEGP(payload.subtotal)}`);
  lines.push(
    `${t("checkout.delivery")}: ${
      payload.deliveryFee === 0 ? t("common.free") : formatEGP(payload.deliveryFee)
    }`,
  );
  lines.push(`${t("checkout.total")}: ${formatEGP(payload.total)}`);

  return lines.join("\n");
}

export function buildOrderWhatsAppUrl(payload: WhatsAppOrderPayload): string {
  const text = buildOrderWhatsAppMessage(payload);
  return `https://wa.me/${orderWhatsAppNumber()}?text=${encodeURIComponent(text)}`;
}
