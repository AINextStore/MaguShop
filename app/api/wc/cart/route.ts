import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import {
  addToLocalCart,
  buildLocalCart,
  CART_COOKIE,
  emptyCart,
  getStoreCart,
  parseLocalCart,
} from "@/lib/woocommerce/store-api";
import { isWooCommerceConfigured } from "@/lib/woocommerce/client";
import type { Cart } from "@/lib/woocommerce/types";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

async function getCart(request: NextRequest): Promise<Cart> {
  const cookieStore = await cookies();
  const cookieHeader = request.headers.get("cookie") ?? undefined;

  if (isWooCommerceConfigured()) {
    const storeCart = await getStoreCart(cookieHeader);
    if (storeCart.itemCount > 0) return storeCart;
  }

  const local = cookieStore.get(CART_COOKIE)?.value;
  if (local) {
    const parsed = parseLocalCart(local);
    if (parsed.items.length > 0) return parsed;
  }

  return emptyCart();
}

export async function GET(request: NextRequest) {
  const cart = await getCart(request);
  return NextResponse.json(cart);
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    productId: number;
    quantity: number;
  };
  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const cart = await addToLocalCart(current, body.productId, body.quantity ?? 1);

  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function PATCH(request: NextRequest) {
  const body = (await request.json()) as { key: string; quantity: number };
  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  const items = current.items
    .map((i) =>
      i.key === body.key
        ? { id: i.id, quantity: body.quantity }
        : { id: i.id, quantity: i.quantity },
    )
    .filter((i) => i.quantity > 0);

  const cart = await buildLocalCart(items);
  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function DELETE(request: NextRequest) {
  const body = (await request.json()) as { key: string };
  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);

  const items = current.items
    .filter((i) => i.key !== body.key)
    .map((i) => ({ id: i.id, quantity: i.quantity }));

  const cart = await buildLocalCart(items);
  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}
