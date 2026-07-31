import { NextResponse } from "next/server";
import { NEWSLETTER_COUPON_CODE } from "@/config/newsletter";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Captures newsletter emails. Optionally forwards to a webhook
 * (MAILPOET_WEBHOOK_URL or NEWSLETTER_WEBHOOK_URL) if configured.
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

  const webhook =
    process.env.NEWSLETTER_WEBHOOK_URL ||
    process.env.MAILPOET_WEBHOOK_URL;

  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: body?.source ?? "magushop-newsletter",
          coupon: NEWSLETTER_COUPON_CODE,
          subscribedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Still return success to the shopper — coupon UX shouldn't fail silently.
    }
  }

  return NextResponse.json({
    ok: true,
    coupon: NEWSLETTER_COUPON_CODE,
    message: `Hvala! Uporabite kodo ${NEWSLETTER_COUPON_CODE} za 10 % popust pri prvem naročilu.`,
  });
}
