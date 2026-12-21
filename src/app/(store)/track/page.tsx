import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { TrackOrderView } from "@/components/shop/track-order-view";

export const instant = false;

export function trackMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("track.metaTitle"),
    description: t("track.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/track" : "/track" },
  };
}

export const metadata: Metadata = trackMetadata("en");

export default function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; phone?: string }>;
}) {
  return <TrackContent locale="en" searchParams={searchParams} />;
}

export async function TrackContent({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ order?: string; phone?: string }>;
}) {
  const { order, phone } = await searchParams;
  const { t } = getI18n(locale);

  return (
    <Section className="min-h-[60vh]">
      <SectionHeading
        eyebrow={t("track.eyebrow")}
        title={t("track.title")}
        description={t("track.description")}
        align="center"
      />
      <div className="mt-10">
        <TrackOrderView defaultOrder={order ?? ""} defaultPhone={phone ?? ""} />
      </div>
    </Section>
  );
}
