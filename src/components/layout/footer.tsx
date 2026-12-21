"use client";

import Link from "next/link";
import { BRAND } from "@/lib/constants";
import { BrandMark } from "@/components/layout/brand";
import { useLocale } from "@/components/locale-provider";

export function StoreFooter() {
  const { t, href } = useLocale();

  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <BrandMark />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {t("footer.tagline", { tagline: t("brand.tagline") })}
          </p>
        </div>

        <FooterColumn
          title={t("footer.shopTitle")}
          links={[
            { href: "/shop", label: t("footer.allGifts") },
            { href: "/shop?sort=best-selling", label: t("footer.favourites") },
            { href: "/gift-finder", label: t("footer.giftFinder") },
            { href: "/shop?budget=under-500", label: t("footer.under500") },
          ]}
        />

        <FooterColumn
          title={t("footer.helpTitle")}
          links={[
            { href: "/track", label: t("footer.track") },
            { href: "/faq", label: t("footer.faq") },
            { href: "/shipping", label: t("footer.shipping") },
            { href: "/returns", label: t("footer.returns") },
            { href: "/contact", label: t("footer.contact") },
          ]}
        />

        <div>
          <h3 className="eyebrow text-muted-foreground">{t("footer.getInTouch")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-primary"
              >
                WhatsApp {BRAND.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-primary"
              >
                Instagram {BRAND.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={BRAND.tiktok}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-primary"
              >
                TikTok {BRAND.tiktokHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>{t("footer.rights", { year: BRAND.copyrightYear, name: BRAND.name })}</p>
          <div className="flex gap-5">
            <Link href={href("/privacy")} className="hover:text-primary">
              {t("footer.privacy")}
            </Link>
            <Link href={href("/terms")} className="hover:text-primary">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  const { href } = useLocale();
  return (
    <div>
      <h3 className="eyebrow text-muted-foreground">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              href={href(link.href)}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
