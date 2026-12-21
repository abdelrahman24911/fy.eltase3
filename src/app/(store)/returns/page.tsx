import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-content";

export const metadata: Metadata = legalMetadata("en", "returns");

export default function ReturnsPage() {
  return <LegalPage locale="en" slug="returns" />;
}
