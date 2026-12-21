import { NextResponse } from "next/server";
import { isLocale, type Locale } from "@/lib/i18n";
import { sendNewsletterNotification } from "@/lib/notifications/newsletter";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const submissions = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  return ip || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function allowSubmission(key: string, now = Date.now()): boolean {
  const cutoff = now - WINDOW_MS;
  const recent = (submissions.get(key) ?? []).filter((time) => time > cutoff);
  if (recent.length >= MAX_PER_WINDOW) {
    submissions.set(key, recent);
    return false;
  }
  recent.push(now);
  submissions.set(key, recent);
  if (submissions.size > 500) {
    for (const [entry, times] of submissions) {
      if (!times.some((time) => time > cutoff)) submissions.delete(entry);
    }
  }
  return true;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }

  const rawEmail = (payload as { email?: unknown }).email;
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase().slice(0, 254) : "";
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const rawLocale = (payload as { locale?: unknown }).locale;
  const locale: Locale = typeof rawLocale === "string" && isLocale(rawLocale) ? rawLocale : "en";

  if (!allowSubmission(clientKey(request))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const sent = await sendNewsletterNotification(email, locale);
  if (!sent) {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
