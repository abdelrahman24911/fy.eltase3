import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/header";
import { StoreFooter } from "@/components/layout/footer";
import { ShopProvider } from "@/components/shop/shop-provider";
import { LocaleProvider } from "@/components/locale-provider";
import { listCategories } from "@/lib/data/categories";
import { localizeCategory } from "@/lib/i18n-catalog";
import type { Locale } from "@/lib/i18n";

export async function StoreShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const categories = (await listCategories()).map((category) => localizeCategory(locale, category));

  return (
    <LocaleProvider locale={locale}>
      <ShopProvider>
        <div
          lang={locale}
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="flex min-h-full flex-col"
        >
          <Suspense
            fallback={
              <div aria-hidden className="sticky top-0 z-40">
                <div className="h-9 bg-foreground" />
                <div className="h-16 border-b border-border bg-background md:h-20" />
              </div>
            }
          >
            <SiteHeader categories={categories.map(({ name, slug }) => ({ name, slug }))} />
          </Suspense>
          <main id="main" className="flex-1">
            {children}
          </main>
          <StoreFooter />
        </div>
      </ShopProvider>
    </LocaleProvider>
  );
}
