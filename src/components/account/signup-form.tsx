"use client";

import Link from "next/link";
import { useActionState } from "react";
import { LockKeyhole, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { useLocale } from "@/components/locale-provider";
import type { AuthState } from "@/app/(store)/login/actions";
import { registerAccount } from "@/app/(store)/signup/actions";

export function SignupForm() {
  const { t, href, locale } = useLocale();
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    registerAccount,
    null,
  );

  return (
    <form action={formAction} noValidate className="rounded-card border border-border bg-surface p-6 shadow-hairline sm:p-8">
      <input type="hidden" name="locale" value={locale} />
      <div className="space-y-4">
        <Field label={t("auth.fullName")} htmlFor="full_name" required>
          <div className="relative">
            <User className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input id="full_name" name="full_name" autoComplete="name" placeholder={t("auth.fullNamePlaceholder")} className="ps-10" required />
          </div>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("auth.phone")} htmlFor="phone" required>
            <div className="relative">
              <Phone className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t("checkout.phonePlaceholder")} className="ps-10" required />
            </div>
          </Field>
          <Field label={t("auth.email")} htmlFor="email" required>
            <div className="relative">
              <Mail className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input id="email" name="email" type="email" autoComplete="email" placeholder={t("checkout.emailPlaceholder")} className="ps-10" required />
            </div>
          </Field>
        </div>
        <Field label={t("auth.password")} htmlFor="password" required hint={t("auth.passwordHint")}>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input id="password" name="password" type="password" autoComplete="new-password" placeholder="••••••••" className="ps-10" required minLength={6} />
          </div>
        </Field>
      </div>

      {state?.error ? (
        <p role="alert" className="mt-4 rounded-md bg-destructive/10 px-3 py-2.5 text-xs font-medium text-destructive">
          {state.error}
        </p>
      ) : null}
      {state?.notice ? (
        <p role="status" className="mt-4 rounded-md bg-accent-soft px-3 py-2.5 text-xs font-medium text-accent-foreground">
          {state.notice}
        </p>
      ) : null}

      <Button type="submit" className="mt-5 w-full" size="lg" disabled={pending}>
        {pending ? t("auth.creating") : t("auth.createAccount")}
      </Button>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        {t("auth.alreadyHave")}{" "}
        <Link href={href("/login")} className="font-bold text-primary hover:underline">
          {t("auth.signIn")}
        </Link>
      </p>
    </form>
  );
}
