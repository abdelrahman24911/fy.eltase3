import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-content";

export const metadata: Metadata = legalMetadata("en", "privacy");

export default function PrivacyPage() {
  return <LegalPage locale="en" slug="privacy" />;
}
