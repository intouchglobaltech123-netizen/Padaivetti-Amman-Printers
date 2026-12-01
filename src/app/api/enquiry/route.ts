import { NextResponse } from "next/server";
import { business } from "@/data/site";
import { emptyEnquiry, enquiryToText, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

export const runtime = "nodejs";

type DeliveryResult = { ok: true } | { ok: false; status: number; message: string };

async function deliverByResend(enquiry: EnquiryInput): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY!;
  const to = process.env.ENQUIRY_TO_EMAIL!;
  const from = process.env.ENQUIRY_FROM_EMAIL || "PAP Website <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: enquiry.email.trim(),
      subject: `New quote request: ${enquiry.service} × ${enquiry.quantity} — ${enquiry.name.trim()}`,
      text: enquiryToText(enquiry),
    }),
  });

  if (!res.ok) {
    console.error("[enquiry] Resend rejected the email", res.status, await res.text().catch(() => ""));
    return { ok: false, status: 502, message: "We couldn't send your enquiry right now." };
  }
  return { ok: true };
}

async function deliverByWebhook(enquiry: EnquiryInput): Promise<DeliveryResult> {
  const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...enquiry,
      business: business.name,
      submittedAt: new Date().toISOString(),
      summary: enquiryToText(enquiry),
    }),
  });

  if (!res.ok) {
    console.error("[enquiry] Webhook rejected the enquiry", res.status);
    return { ok: false, status: 502, message: "We couldn't send your enquiry right now." };
  }
  return { ok: true };
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const enquiry = Object.fromEntries(
    Object.keys(emptyEnquiry).map((key) => [key, typeof body[key] === "string" ? (body[key] as string) : ""]),
  ) as EnquiryInput;

  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  let result: DeliveryResult;
  try {
    if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
      result = await deliverByResend(enquiry);
    } else if (process.env.ENQUIRY_WEBHOOK_URL) {
      result = await deliverByWebhook(enquiry);
    } else {
      result = {
        ok: false,
        status: 503,
        message: "Online enquiries aren't connected yet.",
      };
    }
  } catch (error) {
    console.error("[enquiry] Delivery failed", error);
    result = { ok: false, status: 502, message: "We couldn't send your enquiry right now." };
  }

  if (!result.ok) {
    return NextResponse.json({ ok: false, message: result.message }, { status: result.status });
  }
  return NextResponse.json({ ok: true });
}
