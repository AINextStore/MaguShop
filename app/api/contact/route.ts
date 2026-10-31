import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

const INBOX = siteConfig.contact.email;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendViaWordPress(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!baseUrl || !key || !secret) return false;

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(`${baseUrl}/wp-json/magu/v1/contact`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...payload, to: INBOX }),
    cache: "no-store",
  });

  return res.ok;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  } | null;

  const name = body?.name?.trim() ?? "";
  const email = body?.email?.trim() ?? "";
  const subject = body?.subject?.trim() || "Splošno vprašanje";
  const message = body?.message?.trim() ?? "";

  if (!name || !isValidEmail(email) || !message) {
    return NextResponse.json(
      { error: "Manjkajo obvezna polja" },
      { status: 400 },
    );
  }

  let sent = false;
  try {
    sent = await sendViaWordPress({ name, email, subject, message });
  } catch {
    sent = false;
  }

  if (!sent) {
    return NextResponse.json(
      { error: `Sporočila trenutno ni mogoče poslati. Pišite na ${INBOX}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true, to: INBOX });
}
