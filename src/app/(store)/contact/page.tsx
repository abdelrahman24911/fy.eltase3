import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-content";

export const metadata: Metadata = legalMetadata("en", "contact");

export default function ContactPage() {
  return <LegalPage locale="en" slug="contact" />;
}
