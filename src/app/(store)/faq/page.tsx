import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-content";

export const metadata: Metadata = legalMetadata("en", "faq");

export default function FaqPage() {
  return <LegalPage locale="en" slug="faq" />;
}
