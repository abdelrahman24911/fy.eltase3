"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formLocale } from "@/lib/form-locale";
import { getI18n, localePath } from "@/lib/i18n";

export async function signOutAccount(formData: FormData): Promise<void> {
  const locale = formLocale(formData);
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(localePath(locale, "/"));
}

export type ProfileState = { error?: string; ok?: boolean } | null;

export async function updateProfile(
  _prev: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const locale = formLocale(formData);
  const { t } = getI18n(locale);
  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (fullName.length < 2) return { error: t("auth.errorName") };
  if (!/^[0-9+\s\-]{8,20}$/.test(phone)) return { error: t("auth.errorPhone") };

  const supabase = await createClient();
  const { error } = await supabase.rpc("upsert_my_customer", {
    p_full_name: fullName,
    p_phone: phone,
  });
  if (error) return { error: t("account.saveError") };

  revalidatePath("/account");
  revalidatePath("/ar/account");
  return { ok: true };
}
