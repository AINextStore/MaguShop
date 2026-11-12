import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { limitRequests } from "@/lib/security/rate-limit";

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

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const limited = limitRequests(request, "contact", 5, 10 * 60 * 1000);
  if (limited) return limited;

  const body = ((await request.json().catch(() => null)) ?? {}) as Record<
    string,
    unknown
  >;

  // Hidden field that people never see or fill in. A filled value means a
  // script; it gets the same answer as a real send so it learns nothing.
  if (text(body.website)) {
    return NextResponse.json({ success: true });
  }

  const name = text(body.name);
  const email = text(body.email);
  const subject = text(body.subject) || "Splošno vprašanje";
  const message = text(body.message);

  if (!name || !isValidEmail(email) || !message) {
    return NextResponse.json(
      { error: "Manjkajo obvezna polja." },
      { status: 400 },
    );
  }
  if (
    name.length > 100 ||
    email.length > 120 ||
    subject.length > 150 ||
    message.length > 4000
  ) {
    return NextResponse.json(
      { error: "Sporočilo je predolgo. Skrajšajte ga in poskusite znova." },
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

  return NextResponse.json({ success: true });
}
