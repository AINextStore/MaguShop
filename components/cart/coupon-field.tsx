"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";

export function CouponField() {
  const { cart, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const applied = cart.coupon?.code;

  async function submit() {
    if (pending || !code.trim()) return;
    setError("");
    setPending(true);
    try {
      const message = await applyCoupon(code);
      if (message) {
        setError(message);
        return;
      }
      setCode("");
    } finally {
      setPending(false);
    }
  }

  if (applied) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background-subtle)] px-3 py-2.5">
        <p className="text-sm text-[var(--color-text-primary)]">
          Koda <span className="font-semibold">{applied}</span>
        </p>
        <button
          type="button"
          className="text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-warning)]"
          onClick={() => {
            setError("");
            void removeCoupon();
          }}
          disabled={pending}
        >
          Odstrani
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          name="coupon"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void submit();
            }
          }}
          placeholder="Vpiši kodo..."
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-xl border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-secondary)]/55 focus:border-[var(--color-accent)]"
        />
        <Button
          type="button"
          variant="outline"
          disabled={pending || !code.trim()}
          onClick={() => void submit()}
        >
          {pending ? "Preverjam..." : "Uporabi"}
        </Button>
      </div>
      {error && (
        <p className="text-xs text-[var(--color-warning)]">{error}</p>
      )}
    </div>
  );
}
