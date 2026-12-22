"use client";

import * as React from "react";
import Image from "next/image";
import { Gift } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUCKETS, storageUrl, type BucketName } from "@/lib/storage";
import { useLocale } from "@/components/locale-provider";
import { localProductImage } from "@/lib/local-product-images";

interface ProductImageProps {
  /** Supabase Storage path. `null` renders the designed placeholder. */
  path?: string | null;
  slug?: string | null;
  alt: string;
  bucket?: BucketName;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Small label under the glyph on the placeholder. */
  caption?: string;
}

/**
 * Product imagery. Uploaded catalogue images win; products without one fall
 * back to a bundled shop photo, then to a localized "photos coming soon"
 * panel instead of a broken box or an empty initial.
 */
export function ProductImage({
  path,
  slug,
  alt,
  bucket = BUCKETS.products,
  className,
  sizes = "(max-width: 768px) 50vw, 33vw",
  priority,
}: ProductImageProps) {
  const [failed, setFailed] = React.useState(false);
  const src = failed ? null : (storageUrl(bucket, path) ?? localProductImage(slug));

  if (!src) {
    return <ImagePlaceholder className={cn("aspect-square", className)} />;
  }

  return (
    <div
      className={cn("relative aspect-square overflow-hidden bg-surface-muted", className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ImagePlaceholder({ className }: { className?: string }) {
  const { t } = useLocale();

  return (
    <div
      role="img"
      aria-label={t("product.photoComingSoon")}
      className={cn(
        "@container relative flex select-none items-center justify-center overflow-hidden text-center",
        "bg-[radial-gradient(120%_120%_at_20%_15%,var(--color-surface)_0%,var(--color-surface-muted)_55%,var(--color-muted)_100%)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute -right-8 -top-10 size-36 rounded-full bg-primary/10 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-12 -left-8 size-32 rounded-full bg-accent/10 blur-2xl"
      />

      <div className="relative flex flex-col items-center gap-2 px-4">
        <span className="flex size-9 items-center justify-center rounded-pill border border-border/80 bg-surface/80 text-primary shadow-hairline @3xs:size-12">
          <Gift className="size-4 @3xs:size-6" strokeWidth={1.6} aria-hidden />
        </span>
        <span className="hidden text-[11px] font-bold leading-tight text-foreground/80 @3xs:block @sm:text-base">
          {t("product.photoComingSoon")}
        </span>
        <span className="hidden max-w-[28ch] text-xs leading-relaxed text-muted-foreground @sm:block">
          {t("product.photoComingSoonBody")}
        </span>
      </div>
    </div>
  );
}
