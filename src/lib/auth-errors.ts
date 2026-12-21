import { getI18n, type Locale, type TranslationKey } from "@/lib/i18n";

export function localizeAuthError(
  message: string,
  locale: Locale,
  fallbackKey: TranslationKey = "auth.errorGeneric",
): string {
  const { t } = getI18n(locale);
  if (/invalid login credentials/i.test(message)) return t("auth.errorCredentials");
  if (/email not confirmed/i.test(message)) return t("auth.errorConfirm");
  if (/too many requests/i.test(message)) return t("auth.errorTooMany");
  return t(fallbackKey);
}
