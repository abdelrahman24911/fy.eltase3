"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formLocale } from "@/lib/form-locale";
import { getI18n, localePath } from "@/lib/i18n";
import { localizeAuthError } from "@/lib/auth-errors";

export type AuthState = { error?: string; notice?: string } | null;

export async function loginWithPassword(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const locale = formLocale(formData);
  const { t } = getI18n(locale);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: t("auth.errorMissing") };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: localizeAuthError(error.message, locale) };

  redirect(localePath(locale, "/account"));
}
