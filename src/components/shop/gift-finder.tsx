"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Cake,
  CalendarRange,
  Feather,
  Flower2,
  Gem,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Home,
  Laugh,
  Sparkles,
  User,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { FacetTag } from "@/lib/data/tags";
import type { TranslationKey } from "@/lib/i18n";
import { shopHref } from "@/lib/shop-params";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

type Kind = "recipient" | "occasion" | "vibe";

const ICONS: Record<string, LucideIcon> = {
  her: Flower2,
  him: User,
  partner: HeartHandshake,
  friend: Users,
  family: Home,
  birthday: Cake,
  anniversary: CalendarRange,
  graduation: GraduationCap,
  "just-because": Sparkles,
  other: Gift,
  cute: Heart,
  funny: Laugh,
  luxury: Gem,
  minimal: Feather,
  romantic: Flower2,
  crazy: Zap,
};

const STEPS: { kind: Kind; eyebrowKey: TranslationKey; titleKey: TranslationKey; subtitleKey: TranslationKey }[] = [
  { kind: "recipient", eyebrowKey: "shop.filterWho", titleKey: "giftFinder.whoTitle", subtitleKey: "giftFinder.whoSub" },
  { kind: "occasion", eyebrowKey: "shop.filterOccasion", titleKey: "giftFinder.occasionTitle", subtitleKey: "giftFinder.occasionSub" },
  { kind: "vibe", eyebrowKey: "shop.filterVibe", titleKey: "giftFinder.vibeTitle", subtitleKey: "giftFinder.vibeSub" },
];

type Answers = Record<Kind, string>;

export function GiftFinder({
  options,
  initialTag = "",
}: {
  options: Record<Kind, FacetTag[]>;
  initialTag?: string;
}) {
  const router = useRouter();
  const { t, locale } = useLocale();

  const [answers, setAnswers] = React.useState<Answers>(() => {
    const chosen = initialTag || "";
    const has = (kind: Kind) => options[kind].some((tag) => tag.slug === chosen);
    return {
      recipient: has("recipient") ? chosen : "",
      occasion: has("occasion") ? chosen : "",
      vibe: "",
    };
  });

  const [step, setStep] = React.useState(() => {
    if (!answers.recipient) return 0;
    if (!answers.occasion) return 1;
    if (!answers.vibe) return 2;
    return 3;
  });

  function choose(kind: Kind, slug: string) {
    setAnswers((prev) => ({ ...prev, [kind]: slug }));
    const nextStep = step + 1;
    if (kind === "vibe" || nextStep >= 3) {
      setStep(3);
    } else {
      setStep(nextStep);
    }
  }

  function finish(final: Answers) {
    router.push(shopHref({ ...final, sort: "featured" }, locale));
  }

  const stepIndex = Math.min(step, 3);
  const current = STEPS[stepIndex];
  const progress = stepIndex >= 3 ? 100 : Math.round((stepIndex / 3) * 100);

  if (stepIndex >= 3) {
    return (
      <ReviewAnswers
        answers={answers}
        options={options}
        onEdit={(kind) => setStep(STEPS.findIndex((s) => s.kind === kind))}
        onFinish={() => finish(answers)}
      />
    );
  }

  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-hairline sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep((prev) => Math.max(0, prev - 1))}
          disabled={stepIndex === 0}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          {t("common.back")}
        </button>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t("giftFinder.questionOf", { current: stepIndex + 1, total: 3 })}
        </p>
      </div>

      <div
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-muted"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t("giftFinder.progressAria")}
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div key={current.kind} className="pt-7">
        <p className="eyebrow text-primary">{t(current.eyebrowKey)}</p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
          {t(current.titleKey)}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{t(current.subtitleKey)}</p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {options[current.kind].map((tag) => {
            const Icon = ICONS[tag.slug] ?? Gift;
            const selected = answers[current.kind] === tag.slug;
            return (
              <button
                key={tag.slug}
                type="button"
                onClick={() => choose(current.kind, tag.slug)}
                aria-pressed={selected}
                className={cn(
                  "group relative flex flex-col items-center gap-2 rounded-card border px-4 py-5 text-center transition-all",
                  selected
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-border bg-surface hover:border-primary/40 hover:bg-primary-soft/40",
                )}
              >
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full transition-colors",
                    selected ? "bg-primary text-white" : "bg-surface-muted text-muted-foreground group-hover:text-primary",
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className={cn("text-sm font-bold", selected ? "text-primary" : "text-foreground")}>
                  {tag.name}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {tag.product_count} {t(tag.product_count === 1 ? "giftFinder.giftOne" : "giftFinder.giftsMany")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ReviewAnswers({
  answers,
  options,
  onEdit,
  onFinish,
}: {
  answers: Answers;
  options: Record<Kind, FacetTag[]>;
  onEdit: (kind: Kind) => void;
  onFinish: () => void;
}) {
  const { t } = useLocale();
  const labelOf = (kind: Kind) =>
    options[kind].find((tag) => tag.slug === answers[kind])?.name ?? "";

  return (
    <div className="rounded-card border border-border bg-surface p-6 text-center shadow-hairline sm:p-10">
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-primary-soft text-primary">
        <Sparkles className="size-7" aria-hidden />
      </div>
      <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground">
        {t("giftFinder.briefTitle")}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">{t("giftFinder.briefDescription")}</p>

      <ul className="mx-auto mt-7 max-w-md space-y-2.5 text-start">
        {STEPS.map((s) => (
          <li
            key={s.kind}
            className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface-muted px-4 py-3"
          >
            <span className="text-sm font-semibold text-foreground">
              {t(s.titleKey)} — {labelOf(s.kind)}
            </span>
            <button
              type="button"
              onClick={() => onEdit(s.kind)}
              className="shrink-0 text-xs font-bold text-primary hover:underline"
            >
              {t("common.edit")}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onFinish}
        className="mt-8 inline-flex items-center gap-2 rounded-pill bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-card transition-colors hover:bg-primary-hover"
      >
        {t("giftFinder.showGifts")}
        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
      </button>
    </div>
  );
}
