import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { ConfirmationView } from "@/components/shop/confirmation-view";

export function confirmationMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("confirmation.metaTitle"),
    description: t("confirmation.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/order/confirmation" : "/order/confirmation" },
  };
}

export const metadata: Metadata = confirmationMetadata("en");

export default function ConfirmationPage() {
  return <ConfirmationContent locale="en" />;
}

export function ConfirmationContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  return (
    <Section className="min-h-[60vh]">
      <SectionHeading
        eyebrow={t("confirmation.eyebrow")}
        title={t("confirmation.title")}
        align="center"
      />
      <div className="mt-10">
        <ConfirmationView />
      </div>
    </Section>
  );
}
