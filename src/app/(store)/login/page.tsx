import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { LoginForm } from "@/components/account/login-form";

export const instant = false;

export function loginMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("auth.loginMetaTitle"),
    description: t("auth.loginMetaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/login" : "/login" },
  };
}

export const metadata: Metadata = loginMetadata("en");

export default function LoginPage() {
  return <LoginContent locale="en" />;
}

export function LoginContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  return (
    <Section className="min-h-[65vh]">
      <SectionHeading
        eyebrow={t("auth.loginEyebrow")}
        title={t("auth.loginTitle")}
        description={t("auth.loginDescription")}
        align="center"
      />
      <div className="mx-auto mt-10 max-w-md">
        <LoginForm />
        <p className="mt-4 text-center text-xs text-muted-foreground">{t("auth.guestNote")}</p>
      </div>
    </Section>
  );
}
