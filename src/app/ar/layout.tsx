import type { Metadata } from "next";
import { StoreShell } from "@/components/layout/store-shell";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} — هدايا في مصر بتغليف يليق`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "في التاسع استوديو هدايا مصري: صناديق هدايا مختارة، تذكارات مخصصة وتوصيل لكل أنحاء مصر.",
  applicationName: BRAND.name,
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "ar_EG",
    title: `${BRAND.name} — هدايا في مصر بتغليف يليق`,
    description: "صناديق هدايا مختارة، تذكارات مخصصة وتوصيل لكل أنحاء مصر.",
  },
};

export default function ArabicStoreLayout({ children }: { children: React.ReactNode }) {
  return <StoreShell locale="ar">{children}</StoreShell>;
}
