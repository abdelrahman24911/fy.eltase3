import type { Metadata } from "next";
import { HomeContent, homeMetadata } from "@/app/(store)/page";

export const metadata: Metadata = homeMetadata("ar");

export default function ArabicHomePage() {
  return <HomeContent locale="ar" />;
}
