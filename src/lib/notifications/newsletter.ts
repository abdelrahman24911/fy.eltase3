import type { Locale } from "@/lib/i18n";
import { getEmailConfig, getGmailConfig } from "./config";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TIMEOUT_MS = 8_000;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildMessage(email: string, locale: Locale) {
  const language = locale === "ar" ? "Arabic" : "English";
  const subject = `New newsletter subscriber (${locale.toUpperCase()}): ${email}`;
  const text = [
    "New newsletter subscriber",
    `Email: ${email}`,
    `Site language: ${language}`,
    `Submitted: ${new Date().toISOString()}`,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1c1917">
      <h2 style="margin:0 0 12px;font-size:18px">New newsletter subscriber</h2>
      <p style="margin:0 0 6px"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 6px"><strong>Site language:</strong> ${language}</p>
      <p style="margin:0;color:#78716c;font-size:12px">Submitted: ${escapeHtml(new Date().toISOString())}</p>
    </div>
  `.trim();
  return { subject, text, html };
}

async function sendViaGmail(
  email: string,
  locale: Locale,
  config: NonNullable<ReturnType<typeof getGmailConfig>>,
): Promise<boolean> {
  try {
    const mod = (await import("nodemailer")) as unknown as {
      default?: {
        createTransport: (options: unknown) => {
          sendMail: (options: Record<string, unknown>) => Promise<{ messageId?: string }>;
        };
      };
      createTransport?: (options: unknown) => {
        sendMail: (options: Record<string, unknown>) => Promise<{ messageId?: string }>;
      };
    };
    const nodemailer = mod.default ?? mod;
    const transport = nodemailer.createTransport!({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: config.user, pass: config.pass },
      connectionTimeout: TIMEOUT_MS,
      greetingTimeout: TIMEOUT_MS,
      socketTimeout: TIMEOUT_MS,
    });
    const message = buildMessage(email, locale);
    await transport.sendMail({
      from: config.from,
      to: config.to,
      replyTo: email,
      ...message,
    });
    return true;
  } catch {
    return false;
  }
}

async function sendViaResend(
  email: string,
  locale: Locale,
  config: NonNullable<ReturnType<typeof getEmailConfig>>,
): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const message = buildMessage(email, locale);
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: config.to,
        reply_to: email,
        ...message,
      }),
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Sends one newsletter signup notification to the store owner through the same
 * server-only email channel used for order notifications. Never throws and
 * never exposes provider errors or credentials to the caller.
 */
export async function sendNewsletterNotification(email: string, locale: Locale): Promise<boolean> {
  const gmail = getGmailConfig();
  if (gmail) return sendViaGmail(email, locale, gmail);
  const resend = getEmailConfig();
  if (resend) return sendViaResend(email, locale, resend);
  return false;
}
