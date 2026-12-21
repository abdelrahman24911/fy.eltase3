import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { CartView } from "@/components/shop/cart-view";

export function cartMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("cart.metaTitle"),
    description: t("cart.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/cart" : "/cart" },
  };
}

export const metadata: Metadata = cartMetadata("en");

export default function CartPage() {
  return <CartContent locale="en" />;
}

export function CartContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  return (
    <Section className="min-h-[60vh]">
      <SectionHeading
        eyebrow={t("cart.eyebrow")}
        title={t("cart.title")}
        description={t("cart.description")}
      />
      <div className="mt-10">
        <CartView />
      </div>
    </Section>
  );
}
