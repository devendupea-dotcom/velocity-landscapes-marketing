import { NextResponse } from "next/server";
import { siteConfig } from "@/src/siteConfig";

type InquiryPayload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  zip?: unknown;
  service?: unknown;
  details?: unknown;
  sourcePath?: unknown;
  smsConsent?: unknown;
};

const RESEND_API_URL = "https://api.resend.com/emails";
const FALLBACK_FROM_EMAIL = "onboarding@resend.dev";

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function parseBoolean(value: unknown): boolean {
  return value === true || value === "true" || value === "on" || value === 1 || value === "1";
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as InquiryPayload | null;

  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = cleanText(body.name, 120);
  const phone = cleanText(body.phone, 40);
  const email = cleanText(body.email, 160);
  const zip = cleanText(body.zip, 20);
  const service = cleanText(body.service, 120);
  const details = cleanText(body.details, 3000);
  const sourcePath = cleanText(body.sourcePath, 200);
  const smsConsent = parseBoolean(body.smsConsent);

  if (!name || !phone || !details) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  if (!smsConsent) {
    return NextResponse.json({ ok: false, error: "SMS consent is required." }, { status: 400 });
  }

  const subject = `New Velocity inquiry: ${service || "General website inquiry"}`;
  const text = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Service: ${service || "Not specified"}`,
    `ZIP: ${zip || "Not provided"}`,
    `Page: ${sourcePath || "Not provided"}`,
    `SMS Consent: ${smsConsent ? "Yes" : "No"}`,
    "",
    "Project Details:",
    details,
  ].join("\n");

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    if (process.env.NODE_ENV !== "production") {
      // Local/dev fallback so form UX can be tested without third-party email credentials.
      console.warn("RESEND_API_KEY is not configured. Logging inquiry to console (development fallback).");
      console.info(subject);
      console.info(text);
      return NextResponse.json({ ok: true, localFallback: true });
    }

    return NextResponse.json({ ok: false, error: "Email service is not configured." }, { status: 503 });
  }

  const fromEmail = process.env.INQUIRY_FROM_EMAIL || FALLBACK_FROM_EMAIL;

  const resendResponse = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [siteConfig.email],
      reply_to: email || undefined,
      subject,
      text,
    }),
  });

  if (!resendResponse.ok) {
    const errorText = await resendResponse.text();
    console.error("Failed to deliver inquiry email", resendResponse.status, errorText);
    return NextResponse.json({ ok: false, error: "Unable to send inquiry right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
