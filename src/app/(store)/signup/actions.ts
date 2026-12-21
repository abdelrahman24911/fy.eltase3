"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formLocale } from "@/lib/form-locale";
import { getI18n, localePath } from "@/lib/i18n";
import { localizeAuthError } from "@/lib/auth-errors";
import type { AuthState } from "@/app/(store)/login/actions";

export async function registerAccount(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const locale = formLocale(formData);
  const { t } = getI18n(locale);
  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (fullName.length < 2) return { error: t("auth.errorName") };
  if (!/^[0-9+\s\-]{8,20}$/.test(phone)) return { error: t("auth.errorPhone") };
  if (!/.+@.+\..+/.test(email)) return { error: t("auth.errorEmail") };
  if (password.length < 6) return { error: t("auth.errorPassword") };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, phone } },
  });

  if (error) return { error: localizeAuthError(error.message, locale, "auth.errorSignup") };

  // Confirmation emails disabled locally → a session comes back immediately,
  // and we can link the customer row right away.
  if (data.session) {
    await supabase.rpc("upsert_my_customer", {
      p_full_name: fullName,
      p_phone: phone,
      p_email: email,
    });
    redirect(localePath(locale, "/account"));
  }

  return { notice: t("auth.noticeConfirm") };
}
