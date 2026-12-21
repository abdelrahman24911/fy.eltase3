import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalMetadata } from "@/lib/legal-content";

export const metadata: Metadata = legalMetadata("en", "shipping");

export default function ShippingPage() {
  return <LegalPage locale="en" slug="shipping" />;
}
