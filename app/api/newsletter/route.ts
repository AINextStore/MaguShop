import { NextResponse } from "next/server";
import { NEWSLETTER_COUPON_CODE } from "@/config/newsletter";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function couponEmail(email: string) {
  return {
    to: email,
    subject: "Vaša koda — Magu Shop",
    text: [
      "Hvala za prijavo na novice Magu Shop.",
      "",
      `Vaša koda: ${NEWSLETTER_COUPON_CODE}`,
      "",
      "Vpišite jo ob zaključku naročila.",
      "",
      "Magu Shop",
      "https://magushop.si",
    ].join("\n"),
  };
}

async function sendViaWordPress(email: string): Promise<boolean> {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!baseUrl || !key || !secret) return false;

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const mail = couponEmail(email);
  const res = await fetch(`${baseUrl}/wp-json/magu/v1/newsletter`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, subject: mail.subject, message: mail.text }),
    cache: "no-store",
  });

  return res.ok;
}

async function sendViaWebhook(email: string, source: string): Promise<boolean> {
  const webhook =
    process.env.NEWSLETTER_WEBHOOK_URL || process.env.MAILPOET_WEBHOOK_URL;
  if (!webhook) return false;

  const mail = couponEmail(email);
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      source,
      subject: mail.subject,
      message: mail.text,
      coupon: NEWSLETTER_COUPON_CODE,
      subscribedAt: new Date().toISOString(),
    }),
    cache: "no-store",
  });

  return res.ok;
}

/**
 * Saves a newsletter signup and emails the coupon.
 * The code is never returned to the browser.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    source?: string;
  } | null;

  const email = body?.email?.trim().toLowerCase() ?? "";
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Vnesite veljaven e-poštni naslov." },
      { status: 400 },
    );
  }

  const source = body?.source ?? "magushop-newsletter";
  let sent = false;

  try {
    sent = await sendViaWordPress(email);
  } catch {
    sent = false;
  }

  if (!sent) {
    try {
      sent = await sendViaWebhook(email, source);
    } catch {
      sent = false;
    }
  }

  if (!sent) {
    return NextResponse.json(
      { error: "E-pošte trenutno ni mogoče poslati. Poskusite znova." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Hvala. Kodo smo poslali na vaš e-naslov.",
  });
}
