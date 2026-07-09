import { NextResponse } from "next/server";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";

export async function POST(request: Request) {
  const body = await request.json();

  if (!isWooCommerceConfigured()) {
    return NextResponse.json(
      {
        message:
          "WooCommerce ni konfiguriran. Nastavite WC_* spremenljivke v .env.local.",
        demo: true,
        received: body,
      },
      { status: 200 },
    );
  }

  // Production: forward to WooCommerce Store API checkout
  const baseUrl = process.env.WC_STORE_URL?.replace(/\/$/, "");
  const res = await fetch(`${baseUrl}/wp-json/wc/store/v1/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: request.headers.get("cookie") ?? "",
    },
    body: JSON.stringify({
      billing_address: {
        first_name: body.firstName,
        last_name: body.lastName,
        email: body.email,
        phone: body.phone,
        address_1: body.address,
        postcode: body.postcode,
        city: body.city,
        country: "SI",
      },
      shipping_address: {
        first_name: body.firstName,
        last_name: body.lastName,
        address_1: body.address,
        postcode: body.postcode,
        city: body.city,
        country: "SI",
      },
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Checkout failed" },
      { status: res.status },
    );
  }

  const data = await res.json();
  return NextResponse.json({
    redirectUrl: data.payment_result?.redirect_url ?? "/kosarica/",
  });
}
