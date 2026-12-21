import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Heart, PackageCheck, Sparkles, Timer } from "lucide-react";
import { BRAND, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { getI18n, type Locale } from "@/lib/i18n";
import { formatEGP } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/section";

export function aboutMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("about.metaTitle"),
    description: t("about.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/about" : "/about" },
  };
}

export const metadata: Metadata = aboutMetadata("en");

export default function AboutPage() {
  return <AboutContent locale="en" />;
}

export function AboutContent({ locale }: { locale: Locale }) {
  const { t, href } = getI18n(locale);
  const values = [
    { icon: PackageCheck, title: t("about.value1Title"), text: t("about.value1Text") },
    { icon: Timer, title: t("about.value2Title"), text: t("about.value2Text") },
    { icon: Sparkles, title: t("about.value3Title"), text: t("about.value3Text") },
    { icon: Heart, title: t("about.value4Title"), text: t("about.value4Text") },
  ];
  const milestones = [
    { label: t("about.stat1Label"), value: t("about.stat1Value") },
    { label: t("about.stat2Label"), value: formatEGP(FREE_DELIVERY_THRESHOLD) },
    { label: t("about.stat3Label"), value: t("about.stat3Value") },
    { label: t("about.stat4Label"), value: t("about.stat4Value") },
  ];

  return (
    <>
      <Section tone="ink" className="py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-accent">{t("about.heroEyebrow")}</p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3.25rem)] font-black leading-[1.05] tracking-tight text-white">
            {t("about.heroTitle")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/70">{t("about.heroDescription")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={href("/shop")}
              className="inline-flex h-12 items-center gap-2 rounded-pill bg-primary px-6 text-sm font-bold text-white shadow-card transition-colors hover:bg-primary-hover"
            >
              {t("about.browseGifts")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
            <Link
              href={href("/gift-finder")}
              className="inline-flex h-12 items-center gap-2 rounded-pill border border-white/25 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              {t("about.findIn3")}
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="max-w-xl space-y-5 text-[15px] leading-relaxed text-muted-foreground">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>

          <dl className="grid grid-cols-2 gap-4">
            {milestones.map((item) => (
              <div
                key={item.label}
                className="rounded-card border border-border bg-surface p-5 shadow-hairline"
              >
                <dd className="text-2xl font-black tracking-tight text-foreground">{item.value}</dd>
                <dt className="mt-1 text-[13px] leading-snug text-muted-foreground">{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow={t("about.valuesEyebrow")}
          title={t("about.valuesTitle")}
          description={t("about.valuesDescription")}
        />
        <ul className="grid gap-5 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-card border border-border bg-surface p-6 shadow-hairline"
            >
              <span className="grid size-11 place-items-center rounded-pill bg-primary-soft text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-t border-border bg-primary-soft">
        <div className="container-page flex flex-col items-center gap-5 py-14 text-center">
          <p className="eyebrow text-primary">{t("about.sayHelloEyebrow")}</p>
          <h2 className="max-w-2xl text-title font-extrabold tracking-tight text-foreground">
            {t("about.sayHelloTitle")}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            {t("about.sayHelloDescription")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-pill bg-primary px-6 text-sm font-bold text-white shadow-card transition-colors hover:bg-primary-hover"
            >
              {t("about.chatWhatsapp")}
            </a>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-pill border border-border bg-surface px-6 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t("about.instagramDm")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
