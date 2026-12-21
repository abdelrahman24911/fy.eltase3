import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-content";

export const metadata: Metadata = legalMetadata("en", "terms");

export default function TermsPage() {
  return <LegalPage locale="en" slug="terms" />;
}
