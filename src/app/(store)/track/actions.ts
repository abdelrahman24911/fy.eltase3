"use server";

import { trackOrder, type TrackedOrder } from "@/lib/data/track";
import { getI18n, isLocale, type Locale } from "@/lib/i18n";

export type TrackLookupState =
  | { kind: "idle" }
  | { kind: "empty"; error: string }
  | { kind: "not-found" }
  | { kind: "error"; error: string }
  | { kind: "ok"; order: TrackedOrder };

export async function lookupTrackedOrder(
  _prev: TrackLookupState,
  formData: FormData,
): Promise<TrackLookupState> {
  const rawLocale = String(formData.get("locale") ?? "en");
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const { t } = getI18n(locale);
  const orderNumber = String(formData.get("order_number") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!orderNumber || !phone) {
    return { kind: "empty", error: t("track.error") };
  }

  try {
    const order = await trackOrder(orderNumber, phone);
    return order ? { kind: "ok", order } : { kind: "not-found" };
  } catch {
    return { kind: "error", error: t("track.loadError") };
  }
}
