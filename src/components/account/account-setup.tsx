"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { useLocale } from "@/components/locale-provider";
import { updateProfile, type ProfileState } from "@/app/(store)/account/actions";

/**
 * Shown when a signed-in user has no linked customer row yet (for example an
 * account created outside the signup flow). Saving creates the row via
 * `upsert_my_customer`, after which the full account page renders.
 */
export function AccountSetup({
  fullName,
  phone,
  email,
}: {
  fullName: string;
  phone: string;
  email: string;
}) {
  const { t, locale } = useLocale();
  const [state, formAction, pending] = useActionState<ProfileState, FormData>(
    updateProfile,
    null,
  );

  return (
    <section className="max-w-xl rounded-card border border-border bg-surface p-6 shadow-hairline sm:p-8">
      <p className="text-sm text-muted-foreground">
        {t("account.signedInAs", { email })}
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        <input type="hidden" name="locale" value={locale} />
        <Field label={t("account.fullName")} htmlFor="setup_name" required>
          <Input
            id="setup_name"
            name="full_name"
            defaultValue={fullName}
            autoComplete="name"
            disabled={pending}
            required
          />
        </Field>
        <Field label={t("account.phone")} htmlFor="setup_phone" required hint={t("account.phoneHint")}>
          <Input
            id="setup_phone"
            name="phone"
            type="tel"
            inputMode="tel"
            defaultValue={phone}
            autoComplete="tel"
            disabled={pending}
            required
          />
        </Field>
        {state?.error ? (
          <p
            role="alert"
            className="rounded-md bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
          >
            {state.error}
          </p>
        ) : null}
        <Button type="submit" variant="primary" size="sm" disabled={pending}>
          <Save className="size-4" aria-hidden />
          {pending ? t("account.saving") : t("account.createProfile")}
        </Button>
      </form>
    </section>
  );
}
