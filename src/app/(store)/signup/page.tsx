import type { Metadata } from "next";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { SignupForm } from "@/components/account/signup-form";

export const instant = false;

export function signupMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("auth.signupMetaTitle"),
    description: t("auth.signupMetaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/signup" : "/signup" },
  };
}

export const metadata: Metadata = signupMetadata("en");

export default function SignupPage() {
  return <SignupContent locale="en" />;
}

export function SignupContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  return (
    <Section className="min-h-[65vh]">
      <SectionHeading
        eyebrow={t("auth.signupEyebrow")}
        title={t("auth.signupTitle")}
        description={t("auth.signupDescription")}
        align="center"
      />
      <div className="mx-auto mt-10 max-w-md">
        <SignupForm />
      </div>
    </Section>
  );
}
