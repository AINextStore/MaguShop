import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { clampQuantity } from "@/lib/commerce/local-cart";
import { limitRequests } from "@/lib/security/rate-limit";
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

const BAD_REQUEST = { error: "Neveljavna zahteva za košarico." };

async function readBody(request: NextRequest): Promise<Record<string, unknown>> {
  const body = (await request.json().catch(() => null)) as unknown;
  return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
}

function positiveInt(value: unknown): number | null {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : null;
}

function price(value: unknown): number | null {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number < 100000 ? number : null;
}

/**
 * Product details sent by the page for an instant add. They only feed what the
 * cart shows; the order itself is priced by WooCommerce from the product id.
 */
function readSnapshot(value: unknown, productId: number): CartProductSnapshot | undefined {
  if (!value || typeof value !== "object") return undefined;
  const row = value as Record<string, unknown>;
  const current = price(row.price);
  if (positiveInt(row.id) !== productId || current === null) return undefined;
  if (typeof row.name !== "string" || typeof row.slug !== "string") return undefined;

  return {
    id: productId,
    name: row.name.slice(0, 200),
    slug: row.slug.slice(0, 200),
    price: current,
    regularPrice: price(row.regularPrice) ?? current,
    image: typeof row.image === "string" ? row.image.slice(0, 600) : "",
  };
}

function limited(request: NextRequest) {
  return limitRequests(request, "cart", 120, 60 * 1000);
}

export async function GET() {
  const cookieStore = await cookies();
  const cart = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  return NextResponse.json(cart);
}

export async function POST(request: NextRequest) {
  const blocked = limited(request);
  if (blocked) return blocked;

  const body = await readBody(request);
  const productId = positiveInt(body.productId);
  const quantity = clampQuantity(body.quantity ?? 1);
  if (!productId || quantity < 1) {
    return NextResponse.json(BAD_REQUEST, { status: 400 });
  }

  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const cart = await addToLocalCart(
    current,
    productId,
    quantity,
    readSnapshot(body.product, productId),
  );

  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function PATCH(request: NextRequest) {
  const blocked = limited(request);
  if (blocked) return blocked;

  const body = await readBody(request);
  if (typeof body.key !== "string" || !body.key || body.key.length > 80) {
    return NextResponse.json(BAD_REQUEST, { status: 400 });
  }

  const cookieStore = await cookies();
  const current = parseLocalCart(cookieStore.get(CART_COOKIE)?.value);
  const cart = updateLocalCartItem(current, body.key, clampQuantity(body.quantity));

  const response = NextResponse.json(cart);
  response.cookies.set(CART_COOKIE, JSON.stringify(cart), COOKIE_OPTIONS);
  return response;
}

export async function DELETE(request: NextRequest) {
  const blocked = limited(request);
  if (blocked) return blocked;

  const body = await readBody(request);
  if (typeof body.key !== "string" || !body.key || body.key.length > 80) {
    return NextResponse.json(BAD_REQUEST, { status: 400 });
  }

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
