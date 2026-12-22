import { Info } from "lucide-react";
import { getI18n, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function DemoNotice({ locale, className }: { locale: Locale; className?: string }) {
  const { t } = getI18n(locale);
  return (
    <p
      role="note"
      className={cn(
        "flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
      <span>{t("demo.notice")}</span>
    </p>
  );
}
