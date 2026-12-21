import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutContent, aboutMetadata } from "@/app/(store)/about/page";
import { AccountPageContent, accountMetadata } from "@/app/(store)/account/page";
import { CartContent, cartMetadata } from "@/app/(store)/cart/page";
import { CheckoutContent, checkoutMetadata } from "@/app/(store)/checkout/page";
import { GiftFinderContent, giftFinderMetadata } from "@/app/(store)/gift-finder/page";
import { LoginContent, loginMetadata } from "@/app/(store)/login/page";
import {
  ConfirmationContent,
  confirmationMetadata,
} from "@/app/(store)/order/confirmation/page";
import { ProductContent, productMetadata } from "@/app/(store)/product/[slug]/page";
import { ShopContent, shopMetadata } from "@/app/(store)/shop/page";
import { SignupContent, signupMetadata } from "@/app/(store)/signup/page";
import { TrackContent, trackMetadata } from "@/app/(store)/track/page";
import { WishlistContent, wishlistMetadata } from "@/app/(store)/wishlist/page";
import { LegalPage } from "@/components/legal-page";
import { isLegalSlug, legalMetadata } from "@/lib/legal-content";

export const instant = false;

interface ArabicCatchallProps {
  params: Promise<{ path: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
  searchParams,
}: ArabicCatchallProps): Promise<Metadata> {
  const { path } = await params;
  const [first, second] = path;

  if (path.length === 1) {
    switch (first) {
      case "about":
        return aboutMetadata("ar");
      case "account":
        return accountMetadata("ar");
      case "cart":
        return cartMetadata("ar");
      case "checkout":
        return checkoutMetadata("ar");
      case "gift-finder":
        return giftFinderMetadata("ar");
      case "login":
        return loginMetadata("ar");
      case "signup":
        return signupMetadata("ar");
      case "track":
        return trackMetadata("ar");
      case "wishlist":
        return wishlistMetadata("ar");
      case "shop":
        return shopMetadata("ar", searchParams);
      default:
        if (isLegalSlug(first)) return legalMetadata("ar", first);
    }
  }

  if (path.length === 2) {
    if (first === "product" && second) return productMetadata(second, "ar");
    if (first === "order" && second === "confirmation") return confirmationMetadata("ar");
  }

  return { title: "الصفحة غير موجودة" };
}

export default async function ArabicCatchallPage({
  params,
  searchParams,
}: ArabicCatchallProps) {
  const { path } = await params;
  const [first, second] = path;

  if (path.length === 1) {
    switch (first) {
      case "about":
        return <AboutContent locale="ar" />;
      case "account":
        return <AccountPageContent locale="ar" />;
      case "cart":
        return <CartContent locale="ar" />;
      case "checkout":
        return <CheckoutContent locale="ar" />;
      case "gift-finder":
        return <GiftFinderContent locale="ar" searchParams={searchParams} />;
      case "login":
        return <LoginContent locale="ar" />;
      case "signup":
        return <SignupContent locale="ar" />;
      case "shop":
        return <ShopContent locale="ar" searchParams={searchParams} />;
      case "track":
        return <TrackContent locale="ar" searchParams={searchParams} />;
      case "wishlist":
        return <WishlistContent locale="ar" />;
      default:
        if (isLegalSlug(first)) return <LegalPage locale="ar" slug={first} />;
    }
  }

  if (path.length === 2) {
    if (first === "product" && second) return <ProductContent slug={second} locale="ar" />;
    if (first === "order" && second === "confirmation") {
      return <ConfirmationContent locale="ar" />;
    }
  }

  notFound();
}
