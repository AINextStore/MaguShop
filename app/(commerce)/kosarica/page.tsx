"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PriceDisplay } from "@/components/product/price-display";
import { CouponField } from "@/components/cart/coupon-field";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils/format-price";

export default function CartPage() {
  const { cart, updateItem, removeItem } = useCart();

  return (
    <div className="premium-page min-h-screen">
      <Container className="py-12 md:py-20">
        <header className="page-header">
          <p className="section-label">Nakupovanje</p>
          <h1 className="section-title text-brand-900">Košarica</h1>
        </header>

        {cart.items.length === 0 ? (
          <div className="card-premium mt-12 rounded-[1.75rem] p-12 text-center">
            <p className="text-brand-500">Vaša košarica je prazna.</p>
            <Link href="/trgovina/" className="mt-6 inline-block">
              <Button>Nadaljuj z nakupovanjem</Button>
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <ul className="space-y-4 lg:col-span-2">
              {cart.items.map((item) => (
                <li
                  key={item.key}
                  className="card-premium flex gap-4 rounded-2xl p-4"
                >
                  {item.image && (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/product/${item.slug}/`}
                      className="font-display font-semibold text-brand-900 hover:text-brand-700"
                    >
                      {item.name}
                    </Link>
                    <PriceDisplay
                      price={item.price}
                      regularPrice={item.regularPrice}
                      size="sm"
                    />
                    <div className="mt-auto flex items-center gap-3 pt-3">
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-200 bg-white text-brand-600 hover:bg-brand-50"
                        onClick={() =>
                          updateItem(item.key, Math.max(1, item.quantity - 1))
                        }
                      >
                        −
                      </button>
                      <span className="min-w-[1.5rem] text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-200 bg-white text-brand-600 hover:bg-brand-50"
                        onClick={() => updateItem(item.key, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="ml-auto text-sm font-medium text-brand-400 hover:text-red-500"
                        onClick={() => removeItem(item.key)}
                      >
                        Odstrani
                      </button>
                    </div>
                  </div>
                  <p className="font-display font-bold text-brand-900">
                    {formatPrice(item.lineTotal)}
                  </p>
                </li>
              ))}
            </ul>

            <aside className="card-premium sticky top-24 h-fit rounded-[1.75rem] p-6">
              <h2 className="font-display font-bold text-brand-900">Povzetek</h2>
              <div className="mt-4">
                <CouponField />
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-brand-500">
                  <dt>Vmesna vsota</dt>
                  <dd className="font-medium text-brand-800">
                    {formatPrice(cart.subtotal)}
                  </dd>
                </div>
                {(cart.discount ?? 0) > 0 && (
                  <div className="flex justify-between text-[var(--color-accent)]">
                    <dt>Popust</dt>
                    <dd>−{formatPrice(cart.discount ?? 0)}</dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-brand-100 pt-3 font-display text-lg font-bold text-brand-900">
                  <dt>Skupaj</dt>
                  <dd>{formatPrice(cart.total)}</dd>
                </div>
              </dl>
              <Link href="/checkout/" className="mt-6 block">
                <Button fullWidth size="lg">
                  Na blagajno
                </Button>
              </Link>
            </aside>
          </div>
        )}
      </Container>
    </div>
  );
}
