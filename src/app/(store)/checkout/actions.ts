"use server";

import { after } from "next/server";
import { checkoutSchema } from "@/lib/checkout";
import { getI18n, type Locale, type TranslationKey } from "@/lib/i18n";
import { localizeProductName } from "@/lib/i18n-catalog";
import { createOrder } from "@/lib/data/orders";
import { getCheckoutLines } from "@/lib/data/products";
import { dispatchNotifications } from "@/lib/notifications/dispatch";
import { buildOrderWhatsAppUrl, type WhatsAppOrderItem } from "@/lib/order-whatsapp";

export type PlaceOrderInput = {
  items: { product_id: string; quantity: number; personalization?: Record<string, string> }[];
  full_name: string;
  phone: string;
  email?: string;
  governorate: string;
  area?: string;
  delivery_address: string;
  delivery_notes?: string;
  gift_message?: string;
  payment_method: "cash_on_delivery" | "card";
  locale?: Locale;
};

export type PlaceOrderResult =
  | {
      ok: true;
      order: {
        id: string;
        order_number: string;
        subtotal: number;
        delivery_fee: number;
        total: number;
        payment_method: "cash_on_delivery" | "card";
      };
      whatsapp_url: string;
    }
  | { ok: false; error: string };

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

const ORDER_ERROR_KEYS: Record<string, TranslationKey> = {
  "Your cart is empty.": "checkout.errorCart",
  "Please enter the recipient full name.": "checkout.errorName",
  "Please enter a valid phone number.": "checkout.errorPhone",
  "Please choose a governorate.": "checkout.errorGovernorate",
  "Please enter a delivery address.": "checkout.errorAddress",
};

export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const { locale = "en", ...orderInput } = input;
  const { t } = getI18n(locale);

  const parsed = checkoutSchema.safeParse(orderInput);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return { ok: false, error: t(FIELD_ERROR_KEYS[field] ?? "checkout.errorGeneric") };
  }

  const {
    items,
    governorate,
    payment_method,
    full_name,
    phone,
    email,
    area,
    delivery_address,
    delivery_notes,
    gift_message,
  } = parsed.data;

  const productIds = [...new Set(items.map((item) => item.product_id))];
  const snapshot = await getCheckoutLines(productIds);

  for (const item of items) {
    const product = snapshot[item.product_id];
    if (!product) return { ok: false, error: t("checkout.errorUnavailable") };
    const name = localizeProductName(locale, product.slug, product.name);
    if (!product.is_active) {
      return { ok: false, error: t("checkout.errorInactive", { name }) };
    }
    if (item.quantity > product.stock_quantity) {
      return {
        ok: false,
        error: t("checkout.errorStock", { count: product.stock_quantity, name }),
      };
    }
  }

  const whatsappItems: WhatsAppOrderItem[] = items.map((item) => {
    const product = snapshot[item.product_id];
    return {
      name: localizeProductName(locale, product.slug, product.name),
      quantity: item.quantity,
      unitPrice: product.price,
      personalization: item.personalization,
    };
  });

  // Delivery fee and payment status are derived server-side inside the
  // `create_order` RPC (P0 §10.1 #2) — the app sends the payment method only.
  try {
    const order = await createOrder({
      items,
      full_name,
      phone,
      email: email || undefined,
      governorate,
      area: area || undefined,
      delivery_address,
      delivery_notes: delivery_notes || undefined,
      gift_message: gift_message || undefined,
      source: "website",
      payment_method,
    });

    // Best-effort immediate delivery of the owner notification (email). The
    // outbox row was written atomically with the order inside `create_order`;
    // `after` runs once the response is sent, so a slow or failing email call
    // can never delay or invalidate the order. The cron sweep retries anything
    // missed.
    after(() => dispatchNotifications());

    const whatsapp_url = buildOrderWhatsAppUrl({
      orderNumber: order.order_number,
      fullName: full_name,
      phone,
      email: email || undefined,
      governorate,
      area: area || undefined,
      address: delivery_address,
      notes: delivery_notes || undefined,
      giftMessage: gift_message || undefined,
      paymentMethod: payment_method,
      items: whatsappItems,
      subtotal: order.subtotal,
      deliveryFee: order.delivery_fee,
      total: order.total,
      locale,
    });

    return { ok: true, order: { ...order, payment_method }, whatsapp_url };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? cleanOrderError(error.message, t)
          : t("checkout.errorGeneric"),
    };
  }
}

function cleanOrderError(message: string, t: (key: TranslationKey) => string): string {
  const key = ORDER_ERROR_KEYS[message];
  return key ? t(key) : t("checkout.errorGeneric");
}
