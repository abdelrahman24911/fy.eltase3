import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getI18n, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function NotFoundContent({
  locale,
  standalone = false,
}: {
  locale: Locale;
  standalone?: boolean;
}) {
  const { t, href } = getI18n(locale);

  return (
    <section
      className={cn(
        "container-page flex flex-col items-center justify-center py-20 text-center sm:py-28",
        standalone && "min-h-dvh",
      )}
    >
      <p className="text-[clamp(5rem,18vw,9rem)] font-black leading-none tracking-tighter text-primary/15">
        {t("notFound.code")}
      </p>
      <p className="eyebrow mt-2 text-primary">{t("notFound.eyebrow")}</p>
      <h1 className="mt-3 max-w-xl text-title font-extrabold tracking-tight text-foreground">
        {t("notFound.title")}
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        {t("notFound.description")}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={href("/")}
          className="inline-flex h-12 items-center justify-center rounded-pill bg-primary px-6 text-sm font-bold text-white shadow-card transition-colors hover:bg-primary-hover"
        >
          {t("notFound.home")}
        </Link>
        <Link
          href={href("/shop")}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-pill border border-border bg-surface px-6 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {t("notFound.shop")}
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
