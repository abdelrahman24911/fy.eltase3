import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getI18n, type Locale } from "@/lib/i18n";
import { Section, SectionHeading } from "@/components/ui/section";
import { AccountContent as AccountPanel } from "@/components/account/account-content";
import { AccountSetup } from "@/components/account/account-setup";
import { getCustomerAccount } from "@/lib/data/account";
import { getSession } from "@/lib/data/auth";

export const instant = false;

export function accountMetadata(locale: Locale): Metadata {
  const t = getI18n(locale).t;
  return {
    title: t("account.metaTitle"),
    description: t("account.metaDescription"),
    alternates: { canonical: locale === "ar" ? "/ar/account" : "/account" },
  };
}

export const metadata: Metadata = accountMetadata("en");

export default function AccountPage() {
  return <AccountPageContent locale="en" />;
}

export async function AccountPageContent({ locale }: { locale: Locale }) {
  const { t } = getI18n(locale);
  const account = await getCustomerAccount();

  if (!account) {
    const user = await getSession();
    // Middleware keeps signed-out visitors out; guard the edge case anyway.
    if (!user) notFound();

    const fullName =
      typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "";
    const phone = typeof user.user_metadata?.phone === "string" ? user.user_metadata.phone : "";

    return (
      <Section>
        <SectionHeading
          eyebrow={t("account.eyebrow")}
          title={t("account.setupTitle")}
          description={t("account.setupDescription")}
        />
        <div className="mt-10">
          <AccountSetup fullName={fullName} phone={phone} email={user.email ?? ""} />
        </div>
      </Section>
    );
  }

  return (
    <Section>
      <SectionHeading
        eyebrow={t("account.eyebrow")}
        title={t("account.greeting", {
          name: account.customer.full_name ?? t("account.greetingFallback"),
        })}
        description={t("account.description")}
      />
      <div className="mt-10">
        <AccountPanel customer={account.customer} orders={account.orders} />
      </div>
    </Section>
  );
}
