"use client";

import * as React from "react";
import { getI18n, type Locale, type Translator } from "@/lib/i18n";

const LocaleContext = React.createContext<Translator>(getI18n("en"));

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => getI18n(locale), [locale]);

  React.useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = value.dir;
    root.classList.toggle("lang-ar", locale === "ar");
  }, [locale, value.dir]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Translator {
  return React.useContext(LocaleContext);
}
