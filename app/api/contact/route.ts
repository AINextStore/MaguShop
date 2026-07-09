import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { error: "Manjkajo obvezna polja" },
      { status: 400 },
    );
  }

  // Production: pošlji e-pošto prek Resend/SendGrid ali WP webhook
  console.info("[contact]", {
    name: body.name,
    email: body.email,
    subject: body.subject,
    message: body.message,
  });

  return NextResponse.json({ success: true });
}
