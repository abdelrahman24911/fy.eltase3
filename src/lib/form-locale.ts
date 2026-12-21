import { isLocale, type Locale } from "@/lib/i18n";

export function formLocale(formData: FormData): Locale {
  const value = formData.get("locale");
  return typeof value === "string" && isLocale(value) ? value : "en";
}
