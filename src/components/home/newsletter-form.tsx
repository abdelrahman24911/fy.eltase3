"use client";

import * as React from "react";
import { Check, Mail } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const { t, locale, href } = useLocale();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "pending" | "ok" | "error">("idle");
  const [message, setMessage] = React.useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      setMessage(t("home.newsletterInvalid"));
      return;
    }
    setStatus("pending");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, locale }),
      });
      if (!response.ok) throw new Error("request failed");
      setStatus("ok");
      setMessage(t("home.newsletterSuccess"));
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(t("home.newsletterError"));
    }
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-md">
      <label htmlFor="newsletter-email" className="sr-only">
        {t("home.newsletterEmailLabel")}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Mail
            className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t("home.newsletterPlaceholder")}
            autoComplete="email"
            disabled={status === "pending"}
            aria-invalid={status === "error" || undefined}
            className="h-12 w-full rounded-pill border border-border-strong bg-surface ps-10 pe-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
          />
        </div>
        <Button type="submit" size="lg" disabled={status === "pending"}>
          {status === "ok" ? <Check className="size-4" aria-hidden /> : null}
          {status === "pending" ? t("home.newsletterSending") : t("home.newsletterButton")}
        </Button>
      </div>
      {message ? (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`mt-2.5 text-xs font-semibold ${
            status === "error" ? "text-destructive" : "text-success"
          }`}
        >
          {message}
        </p>
      ) : null}
      <p className="mt-2.5 text-xs text-muted-foreground">
        <a href={href("/privacy")} className="underline hover:text-primary">
          {t("home.newsletterNote")}
        </a>
      </p>
    </form>
  );
}
