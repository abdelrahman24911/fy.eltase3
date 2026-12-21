"use client";

import Image from "next/image";
import { MessageCircle, RotateCcw, Truck, type LucideIcon } from "lucide-react";
import { BRAND, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { formatEGP } from "@/lib/utils";
import { useLocale } from "@/components/locale-provider";

export function AnnouncementBar() {
  const { t } = useLocale();
  const messages: { icon: LucideIcon; text: string; href?: string }[] = [
    { icon: Truck, text: t("announcement.freeOver", { amount: formatEGP(FREE_DELIVERY_THRESHOLD) }) },
    { icon: RotateCcw, text: t("announcement.easyReturns") },
    { icon: MessageCircle, text: t("announcement.orderWhatsapp"), href: BRAND.whatsapp },
  ];

  return (
    <div className="bg-foreground text-white/90">
      <div className="container-page flex h-9 items-center justify-center overflow-hidden">
        <ul className="flex items-center gap-x-6">
          {messages.map(({ icon: Icon, text, href }, index) => (
            <li
              key={text}
              className={
                index === 1
                  ? "hidden items-center gap-1.5 text-[11px] font-semibold tracking-wide sm:flex"
                  : "flex items-center gap-1.5 text-[11px] font-semibold tracking-wide"
              }
            >
              <Icon className="size-3.5 shrink-0 text-accent" aria-hidden />
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap transition-colors hover:text-accent"
                >
                  {text}
                </a>
              ) : (
                <span className="whitespace-nowrap">{text}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function BrandMark() {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/logo_vector.svg"
        alt={BRAND.name}
        width={585}
        height={284}
        preload
        unoptimized
        className="h-9 w-auto shrink-0"
      />
    </span>
  );
}
