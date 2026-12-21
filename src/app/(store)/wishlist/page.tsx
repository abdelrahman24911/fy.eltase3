import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { WishlistView } from "@/components/shop/wishlist-view";

export const instant = false;

export function wishlistMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("wishlist.metaTitle"),
    description: t("wishlist.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/wishlist" : "/wishlist" },
  };
}

export const metadata: Metadata = wishlistMetadata("en");

export default function WishlistPage() {
  return <WishlistContent locale="en" />;
}

export function WishlistContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  return (
    <Section className="min-h-[60vh]">
      <SectionHeading
        eyebrow={t("wishlist.eyebrow")}
        title={t("wishlist.title")}
        description={t("wishlist.description")}
      />
      <div className="mt-10">
        <WishlistView />
      </div>
    </Section>
  );
}
