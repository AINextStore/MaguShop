import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import {
  addToLocalCart,
  CART_COOKIE,
  emptyCart,
  parseLocalCart,
  removeLocalCartItem,
  updateLocalCartItem,
  type CartProductSnapshot,
} from "@/lib/woocommerce/store-api";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

export async function GET() {
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  return NextResponse.json(cart);
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    productId: number;
    quantity: number;
    product?: CartProductSnapshot;
  };
  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const cart = await addToLocalCart(
    current,
    body.productId,
    body.quantity ?? 1,
    body.product,
  );

  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function PATCH(request: NextRequest) {
  const body = (await request.json()) as { key: string; quantity: number };
  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const cart = updateLocalCartItem(current, body.key, body.quantity);

  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function DELETE(request: NextRequest) {
  const body = (await request.json()) as { key: string };
  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const cart = removeLocalCartItem(current, body.key);

  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function PUT() {
  const response = NextResponse.json(emptyCart());
  response.cookies.set(CART_COOKIE, "", { ...COOKIE_OPTIONS, maxAge: 0 });
  return response;
}
