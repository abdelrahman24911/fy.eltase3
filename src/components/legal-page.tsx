import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { getI18n, type Locale } from "@/lib/i18n";
import { getLegalDoc, type LegalBlock, type LegalSlug } from "@/lib/legal-content";
import { Section } from "@/components/ui/section";

export function LegalPage({ locale, slug }: { locale: Locale; slug: LegalSlug }) {
  const doc = getLegalDoc(locale, slug);
  const { t, href } = getI18n(locale);

  return (
    <>
      <Section tone="ink" className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow text-accent">{doc.eyebrow}</p>
          <h1 className="mt-3 text-[clamp(2rem,4.5vw,3rem)] font-black leading-[1.05] tracking-tight text-white">
            {doc.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">{doc.intro}</p>
        </div>
      </Section>

      {slug === "contact" ? (
        <Section tone="muted" className="py-10 sm:py-12">
          <ul className="grid gap-4 sm:grid-cols-3">
            <li>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-hairline transition-colors hover:border-primary/50"
              >
                <span className="grid size-10 place-items-center rounded-pill bg-success/10 text-success">
                  <MessageCircle className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="eyebrow block text-muted-foreground">WhatsApp</span>
                  <span className="mt-1 block text-base font-bold text-foreground group-hover:text-primary">
                    {t("about.chatWhatsapp")}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-hairline transition-colors hover:border-primary/50"
              >
                <span className="grid size-10 place-items-center rounded-pill bg-primary-soft text-primary">
                  <span className="text-xs font-black tracking-wide" aria-hidden>
                    IG
                  </span>
                </span>
                <span>
                  <span className="eyebrow block text-muted-foreground">Instagram</span>
                  <span className="mt-1 block text-base font-bold text-foreground group-hover:text-primary">
                    {BRAND.instagramHandle}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-hairline transition-colors hover:border-primary/50"
              >
                <span className="grid size-10 place-items-center rounded-pill bg-foreground/5 text-foreground">
                  <span className="text-xs font-black tracking-wide" aria-hidden>
                    TT
                  </span>
                </span>
                <span>
                  <span className="eyebrow block text-muted-foreground">TikTok</span>
                  <span className="mt-1 block text-base font-bold text-foreground group-hover:text-primary">
                    {BRAND.tiktokHandle}
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </Section>
      ) : null}

      <Section className="py-12 sm:py-16">
        <div className="max-w-3xl space-y-10">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.blocks.map((block, index) => (
                  <LegalBlockView key={index} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 flex max-w-3xl flex-col items-start gap-4 rounded-card border border-border bg-surface p-6 shadow-hairline sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-extrabold text-foreground">{doc.helpTitle}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{doc.helpText}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-hover"
            >
              <MessageCircle className="size-4" aria-hidden />
              {t("about.chatWhatsapp")}
            </a>
            <Link
              href={href("/shop")}
              className="inline-flex h-11 items-center rounded-pill border border-border px-5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t("common.shop")}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

function LegalBlockView({ block }: { block: LegalBlock }) {
  if (block.kind === "paragraph") {
    return <p className="text-[15px] leading-relaxed text-muted-foreground">{block.text}</p>;
  }

  if (block.kind === "list") {
    return (
      <ul className="space-y-2.5">
        {block.items.map((item) => (
          <li
            key={item}
            className="flex gap-2.5 text-[15px] leading-relaxed text-muted-foreground"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="overflow-x-auto rounded-card border border-border">
      <table className="w-full min-w-[320px] border-collapse text-sm">
        <thead className="bg-surface-muted/70 text-start">
          <tr>
            {block.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3 text-start text-xs font-extrabold uppercase tracking-wide text-muted-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row.label} className="border-t border-border">
              <th scope="row" className="px-4 py-2.5 text-start font-semibold text-foreground">
                {row.label}
              </th>
              <td className="px-4 py-2.5 text-end font-bold tabular-nums text-foreground">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
