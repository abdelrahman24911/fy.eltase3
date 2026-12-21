import type { Metadata } from "next";
import { getFacetsByKind } from "@/lib/data/tags";
import { getI18n, type Locale } from "@/lib/i18n";
import { localizeTag } from "@/lib/i18n-catalog";
import { Section, SectionHeading } from "@/components/ui/section";
import { GiftFinder } from "@/components/shop/gift-finder";

export const instant = false;

export function giftFinderMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("giftFinder.metaTitle"),
    description: t("giftFinder.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/gift-finder" : "/gift-finder" },
  };
}

export const metadata: Metadata = giftFinderMetadata("en");

export default function GiftFinderPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  return <GiftFinderContent locale="en" searchParams={searchParams} />;
}

export async function GiftFinderContent({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const { t } = getI18n(locale);
  const facets = await getFacetsByKind();

  return (
    <Section className="min-h-[70vh]">
      <SectionHeading
        eyebrow={t("giftFinder.eyebrow")}
        title={t("giftFinder.title")}
        description={t("giftFinder.description")}
        align="center"
      />
      <div className="mx-auto mt-10 max-w-3xl">
        <GiftFinder
          options={{
            recipient: facets.recipient.map((tag) => localizeTag(locale, tag)),
            occasion: facets.occasion.map((tag) => localizeTag(locale, tag)),
            vibe: facets.vibe.map((tag) => localizeTag(locale, tag)),
          }}
          initialTag={tag ?? ""}
        />
      </div>
    </Section>
  );
}
