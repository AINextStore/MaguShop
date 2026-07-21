import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import {
  addToLocalCart,
  buildLocalCart,
  CART_COOKIE,
  emptyCart,
  parseLocalCart,
} from "@/lib/woocommerce/store-api";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

async function getLocalCart(): Promise<ReturnType<typeof parseLocalCart>> {
  const cookieStore = await cookies();
  const local = cookieStore.get(CART_COOKIE)?.value;
  if (local) {
    const parsed = parseLocalCart(local);
    if (parsed.items.length > 0) return parsed;
  }
  return emptyCart();
}

export async function GET() {
  const cart = await getLocalCart();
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

  const cart = await buildLocalCart(items, current.items);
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

  const cart = await buildLocalCart(items, current.items);
  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function PUT() {
  const response = NextResponse.json(emptyCart());
  response.cookies.set(CART_COOKIE, "", { ...COOKIE_OPTIONS, maxAge: 0 });
  return response;
}
