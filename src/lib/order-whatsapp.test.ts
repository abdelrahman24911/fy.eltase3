import { describe, expect, it } from "vitest";
import { ORDER_WHATSAPP_NUMBER } from "@/lib/constants";
import {
  buildOrderWhatsAppMessage,
  buildOrderWhatsAppUrl,
  orderWhatsAppNumber,
  type WhatsAppOrderPayload,
} from "@/lib/order-whatsapp";

const payload: WhatsAppOrderPayload = {
  orderNumber: "FL-1001",
  fullName: "Mona Hassan",
  phone: "+201001234567",
  email: "mona@example.com",
  governorate: "cairo",
  area: "Nasr City",
  address: "12 Nile Street, Apt 4",
  notes: "Call before 6pm",
  giftMessage: "Dear Mona, enjoy your gift!",
  paymentMethod: "cash_on_delivery",
  items: [
    {
      name: "Birthday Bliss Box",
      quantity: 1,
      unitPrice: 650,
      personalization: { "Card message": "Happy birthday!" },
    },
    { name: "Cute Little Things", quantity: 2, unitPrice: 100 },
  ],
  subtotal: 850,
  deliveryFee: 60,
  total: 910,
};

describe("order WhatsApp handoff", () => {
  it("uses a digits-only destination from the single config constant", () => {
    expect(orderWhatsAppNumber()).toBe(ORDER_WHATSAPP_NUMBER.replace(/\D/g, ""));
    expect(orderWhatsAppNumber()).toMatch(/^\d{10,15}$/);
  });

  it("builds an encoded wa.me link containing the full English order", () => {
    const url = buildOrderWhatsAppUrl({ ...payload, locale: "en" });
    expect(url.startsWith(`https://wa.me/${orderWhatsAppNumber()}?text=`)).toBe(true);
    expect(url).not.toMatch(/[\s\n]/);

    const parsed = new URL(url);
    expect(parsed.hostname).toBe("wa.me");
    expect(parsed.pathname).toBe(`/${orderWhatsAppNumber()}`);

    const text = parsed.searchParams.get("text") ?? "";
    expect(text).toContain("New order FL-1001");
    expect(text).toContain("Full name: Mona Hassan");
    expect(text).toContain("Phone (WhatsApp): +201001234567");
    expect(text).toContain("Email: mona@example.com");
    expect(text).toContain("Governorate: Cairo");
    expect(text).toContain("Area / City: Nasr City");
    expect(text).toContain("Street address: 12 Nile Street, Apt 4");
    expect(text).toContain("Delivery notes: Call before 6pm");
    expect(text).toContain("Payment: Cash on delivery");
    expect(text).toContain("• Birthday Bliss Box × 1 — 650 EGP");
    expect(text).toContain("Card message: Happy birthday!");
    expect(text).toContain("• Cute Little Things × 2 — 200 EGP");
    expect(text).toContain("Gift message: Dear Mona, enjoy your gift!");
    expect(text).toContain("Subtotal: 850 EGP");
    expect(text).toContain("Delivery: 60 EGP");
    expect(text).toContain("Total: 910 EGP");
  });

  it("localizes the Arabic message and uses the Arabic governorate name", () => {
    const text = buildOrderWhatsAppMessage({
      ...payload,
      locale: "ar",
      governorate: "giza",
      paymentMethod: "card",
    });
    expect(text).toContain("طلب جديد FL-1001 — في التاسع");
    expect(text).toContain("الاسم بالكامل: Mona Hassan");
    expect(text).toContain("المحافظة: الجيزة");
    expect(text).toContain("طريقة الدفع: الدفع بالكارت");
    expect(text).toContain("رسالة الهدية: Dear Mona, enjoy your gift!");
    expect(text).toContain("الإجمالي: 910 EGP");
  });

  it("marks free delivery and omits empty optional fields", () => {
    const text = buildOrderWhatsAppMessage({
      ...payload,
      email: undefined,
      notes: undefined,
      giftMessage: undefined,
      deliveryFee: 0,
      subtotal: 1200,
      total: 1200,
    });
    expect(text).not.toContain("Email:");
    expect(text).not.toContain("Delivery notes:");
    expect(text).not.toContain("Gift message:");
    expect(text).toContain("Delivery: FREE");
    expect(text).toContain("Total: 1,200 EGP");
  });
});
