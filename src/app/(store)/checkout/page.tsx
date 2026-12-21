import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { CheckoutForm } from "@/components/shop/checkout-form";

export function checkoutMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("checkout.metaTitle"),
    description: t("checkout.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/checkout" : "/checkout" },
  };
}

export const metadata: Metadata = checkoutMetadata("en");

export default function CheckoutPage() {
  return <CheckoutContent locale="en" />;
}

export function CheckoutContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  return (
    <Section>
      <SectionHeading
        eyebrow={t("checkout.eyebrow")}
        title={t("checkout.title")}
        description={t("checkout.description")}
      />
      <div className="mt-10">
        <CheckoutForm />
      </div>
    </Section>
  );
}
