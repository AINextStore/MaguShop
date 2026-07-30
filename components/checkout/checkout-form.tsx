"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  PaymentLogo,
  ShippingLogo,
} from "@/components/checkout/method-logos";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import {
  calculateOrderTotals,
  getPaymentSurcharge,
} from "@/lib/commerce/shipping";
import type {
  PaymentMethodOption,
  ShippingRateOption,
} from "@/lib/woocommerce/types";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

const STEPS = [
  { id: 1, label: "Kontakt" },
  { id: 2, label: "Dostava" },
  { id: 3, label: "Plačilo" },
] as const;

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  city: string;
};

export function CheckoutForm() {
  const { cart, refreshCart } = useCart();
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [shippingRates, setShippingRates] = useState<ShippingRateOption[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodOption[]>([]);
  const [shippingLoading, setShippingLoading] = useState(false);
  const [shippingRateId, setShippingRateId] = useState("");
  const [payment, setPayment] = useState("");
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postcode: "",
    city: "",
  });

  const selectedRate = shippingRates.find((rate) => rate.rateId === shippingRateId);
  const selectedPayment = paymentMethods.find((method) => method.id === payment);

  const totals = useMemo(() => {
    const base = calculateOrderTotals(cart.subtotal, undefined, payment);
    const shipping = selectedRate?.price ?? 0;
    const paymentSurcharge =
      selectedPayment?.surcharge ?? getPaymentSurcharge(payment);

    return {
      ...base,
      shipping,
      paymentSurcharge,
      total: cart.subtotal + shipping + paymentSurcharge,
    };
  }, [cart.subtotal, payment, selectedPayment, selectedRate]);

  const loadShippingAndPayment = useCallback(
    async (preferredShippingRateId?: string) => {
      if (
        !formData.firstName.trim() ||
        !formData.lastName.trim() ||
        !formData.email.trim() ||
        !formData.phone.trim() ||
        !formData.address.trim() ||
        !formData.postcode.trim() ||
        !formData.city.trim()
      ) {
        return;
      }

      setShippingLoading(true);
      setErrorMessage("");

      try {
        const res = await fetch("/api/wc/shipping/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            shippingRateId: preferredShippingRateId || undefined,
          }),
        });

        const data = (await res.json()) as {
          rates?: ShippingRateOption[];
          paymentMethods?: PaymentMethodOption[];
          selectedShippingRateId?: string | null;
          error?: string;
        };

        if (!res.ok) {
          throw new Error(
            data.error ?? "Napaka pri pridobivanju možnosti dostave",
          );
        }

        const rates = data.rates ?? [];
        const methods = data.paymentMethods ?? [];
        setShippingRates(rates);
        setPaymentMethods(methods);

        const nextRateId =
          (preferredShippingRateId &&
            rates.some((rate) => rate.rateId === preferredShippingRateId) &&
            preferredShippingRateId) ||
          data.selectedShippingRateId ||
          rates[0]?.rateId ||
          "";

        setShippingRateId(nextRateId);
        setPayment((current) => {
          if (current && methods.some((method) => method.id === current)) {
            return current;
          }
          return methods[0]?.id ?? "";
        });
      } catch (error) {
        setShippingRates([]);
        setPaymentMethods([]);
        setShippingRateId("");
        setPayment("");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Možnosti dostave trenutno niso na voljo.",
        );
      } finally {
        setShippingLoading(false);
      }
    },
    [formData],
  );

  useEffect(() => {
    if (step !== 2) return;

    const timer = window.setTimeout(() => {
      void loadShippingAndPayment();
    }, 400);

    return () => window.clearTimeout(timer);
  }, [step, loadShippingAndPayment]);

  useEffect(() => {
    if (step !== 3 || !shippingRateId) return;
    void loadShippingAndPayment(shippingRateId);
    // Only refresh payments when entering payment step with a chosen shipping rate.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  function selectShippingRate(rateId: string) {
    setShippingRateId(rateId);
    void loadShippingAndPayment(rateId);
  }

  function updateField(name: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function validateStep(currentStep: number): string | null {
    if (currentStep === 1) {
      if (!formData.firstName.trim() || !formData.lastName.trim()) {
        return "Vnesite ime in priimek.";
      }
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        return "Vnesite veljaven e-poštni naslov.";
      }
      if (!formData.phone.trim()) {
        return "Vnesite telefonsko številko.";
      }
    }

    if (currentStep === 2) {
      if (!formData.address.trim() || !formData.postcode.trim() || !formData.city.trim()) {
        return "Vnesite celoten naslov za dostavo.";
      }
      if (shippingLoading) {
        return "Počakajte, da se naložijo možnosti dostave.";
      }
      if (!shippingRateId) {
        return "Izberite način dostave.";
      }
    }

    if (currentStep === 3) {
      if (!payment) {
        return "Izberite način plačila.";
      }
    }

    return null;
  }

  function goToStep(nextStep: number) {
    if (nextStep > step) {
      for (let i = step; i < nextStep; i += 1) {
        const error = validateStep(i);
        if (error) {
          setErrorMessage(error);
          setStep(i);
          return;
        }
      }
    }
    setErrorMessage("");
    setStep(nextStep);
  }

  async function handleSubmit() {
    const error = validateStep(3) ?? validateStep(2) ?? validateStep(1);
    if (error) {
      setErrorMessage(error);
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/wc/checkout/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          shippingRateId,
          payment,
        }),
      });

      const data = (await res.json()) as {
        redirectUrl?: string;
        error?: string;
        message?: string;
      };

      if (!res.ok) {
        throw new Error(
          data.error ?? data.message ?? "Napaka pri oddaji naročila.",
        );
      }

      await refreshCart();

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }

      if (data.message) {
        setStatus("idle");
        alert(data.message);
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Napaka pri oddaji. Preverite podatke in poskusite znova.",
      );
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-12 text-center">
        <p className="text-xl font-bold text-[var(--color-text-primary)]">
          Košarica je prazna
        </p>
        <Link href="/trgovina/" className="mt-6 inline-block">
          <Button>Nazaj v trgovino</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
      <div className="lg:col-span-3">
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => s.id < step && goToStep(s.id)}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all",
                  step >= s.id
                    ? "bg-[var(--color-accent)] text-white"
                    : "bg-[var(--color-background-subtle)] text-[var(--color-text-secondary)]",
                  s.id < step && "cursor-pointer hover:bg-[var(--color-accent-hover)]",
                )}
              >
                {step > s.id ? "✓" : s.id}
              </button>
              <span
                className={cn(
                  "hidden text-sm font-medium sm:block",
                  step >= s.id
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)]",
                )}
              >
                {s.label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-1 h-0.5 flex-1 rounded",
                    step > s.id
                      ? "bg-[var(--color-accent)]"
                      : "bg-[var(--color-border)]",
                  )}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>

        <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-8">
          {errorMessage && (
            <p className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-[var(--color-warning)]">
              {errorMessage}
            </p>
          )}

          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Kontaktni podatki
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Ime"
                  value={formData.firstName}
                  onChange={(v) => updateField("firstName", v)}
                  required
                />
                <Field
                  label="Priimek"
                  value={formData.lastName}
                  onChange={(v) => updateField("lastName", v)}
                  required
                />
              </div>
              <Field
                label="E-pošta"
                type="email"
                value={formData.email}
                onChange={(v) => updateField("email", v)}
                required
              />
              <Field
                label="Telefon"
                type="tel"
                value={formData.phone}
                onChange={(v) => updateField("phone", v)}
                required
              />
              <Button fullWidth size="lg" onClick={() => goToStep(2)}>
                Nadaljuj na dostavo
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Naslov in dostava
              </h2>
              <Field
                label="Ulica in hišna številka"
                value={formData.address}
                onChange={(v) => updateField("address", v)}
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Poštna številka"
                  value={formData.postcode}
                  onChange={(v) => updateField("postcode", v)}
                  required
                />
                <Field
                  label="Mesto"
                  value={formData.city}
                  onChange={(v) => updateField("city", v)}
                  required
                />
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    Način dostave
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadShippingAndPayment(shippingRateId || undefined)}
                    disabled={shippingLoading}
                    className="text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] disabled:opacity-50"
                  >
                    {shippingLoading ? "Nalagam..." : "Osveži"}
                  </button>
                </div>

                {shippingLoading && shippingRates.length === 0 ? (
                  <p className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-background-subtle)] p-4 text-sm text-[var(--color-text-secondary)]">
                    Nalagam možnosti dostave iz WooCommerce...
                  </p>
                ) : shippingRates.length === 0 ? (
                  <p className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-background-subtle)] p-4 text-sm text-[var(--color-text-secondary)]">
                    Vnesite naslov – nato se prikažejo vaše WooCommerce možnosti dostave.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {shippingRates.map((rate) => (
                      <label
                        key={rate.rateId}
                        className={cn(
                          "flex cursor-pointer items-start gap-4 rounded-[16px] border p-4 transition-colors",
                          shippingRateId === rate.rateId
                            ? "border-[var(--color-accent)] bg-[var(--color-background-subtle)]"
                            : "border-[var(--color-border)] hover:border-[var(--color-accent)]/40",
                        )}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={rate.rateId}
                          checked={shippingRateId === rate.rateId}
                          onChange={() => selectShippingRate(rate.rateId)}
                          className="sr-only"
                        />
                        <ShippingLogo id={rate.rateId} name={rate.name} />
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-[var(--color-text-primary)]">
                            {rate.name}
                          </p>
                          {rate.description && (
                            <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                              {rate.description}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 text-sm font-bold text-[var(--color-accent)]">
                          {rate.price <= 0
                            ? "Brezplačno"
                            : formatPrice(rate.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => goToStep(1)}>
                  Nazaj
                </Button>
                <Button
                  fullWidth
                  size="lg"
                  disabled={shippingLoading || !shippingRateId}
                  onClick={() => goToStep(3)}
                >
                  Nadaljuj na plačilo
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="text-xl font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Način plačila
              </h2>
              <div className="space-y-3">
                {paymentMethods.length === 0 ? (
                  <p className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-background-subtle)] p-4 text-sm text-[var(--color-text-secondary)]">
                    Za izbrani način dostave ni na voljo noben način plačila.
                    Vrnite se nazaj in izberite drugo dostavo, ali preverite
                    nastavitve plačil v WooCommerce.
                  </p>
                ) : (
                  paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={cn(
                        "flex cursor-pointer items-start gap-4 rounded-[16px] border p-4 transition-colors",
                        payment === method.id
                          ? "border-[var(--color-accent)] bg-[var(--color-background-subtle)]"
                          : "border-[var(--color-border)] hover:border-[var(--color-accent)]/40",
                      )}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={payment === method.id}
                        onChange={() => setPayment(method.id)}
                        className="sr-only"
                      />
                      <PaymentLogo id={method.icon || method.id} />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[var(--color-text-primary)]">
                          {method.label}
                        </p>
                        {method.description && (
                          <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                            {method.description}
                          </p>
                        )}
                      </div>
                      {payment === method.id && (
                        <span className="font-bold text-[var(--color-accent)]">✓</span>
                      )}
                    </label>
                  ))
                )}
              </div>

              {status === "error" && !errorMessage && (
                <p className="rounded-xl bg-red-50 p-4 text-sm text-[var(--color-warning)]">
                  Napaka pri oddaji. Preverite podatke in poskusite znova.
                </p>
              )}

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => goToStep(2)}>
                  Nazaj
                </Button>
                <Button
                  fullWidth
                  size="lg"
                  disabled={status === "loading" || !payment}
                  onClick={() => void handleSubmit()}
                >
                  {status === "loading"
                    ? "Obdelujem naročilo..."
                    : `Oddaj naročilo · ${formatPrice(totals.total)}`}
                </Button>
              </div>

              <p className="text-center text-xs text-[var(--color-text-secondary)]">
                Varno oddajanje naročila prek WooCommerce
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="sticky top-24 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6">
          <h3 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Povzetek naročila
          </h3>
          <ul className="mt-5 space-y-4">
            {cart.items.map((item) => (
              <li key={item.key} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[var(--color-background-subtle)]">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                  {formatPrice(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Vmesna vsota</dt>
              <dd>{formatPrice(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Dostava</dt>
              <dd className="font-medium text-[var(--color-accent)]">
                {selectedRate
                  ? selectedRate.price <= 0
                    ? "Brezplačno"
                    : formatPrice(selectedRate.price)
                  : "—"}
              </dd>
            </div>
            {selectedRate && (
              <div className="text-xs text-[var(--color-text-secondary)]">
                {selectedRate.name}
              </div>
            )}
            {totals.paymentSurcharge > 0 && (
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <dt>Doplačilo ob prevzemu</dt>
                <dd>{formatPrice(totals.paymentSurcharge)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-lg font-bold text-[var(--color-text-primary)]">
              <dt>Skupaj</dt>
              <dd>{formatPrice(totals.total)}</dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-2.5 rounded-[16px] bg-[var(--color-background-subtle)] p-4 text-xs text-[var(--color-text-secondary)]">
            <li className="flex items-center gap-2">
              <TrustCheck />
              Šifrirano in varno oddajanje naročila
            </li>
            <li className="flex items-center gap-2">
              <TrustCheck />
              14-dnevna garancija vračila denarja
            </li>
            <li className="flex items-center gap-2">
              <TrustCheck />
              Pošljemo v 1–2 delovnih dneh
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function TrustCheck() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 text-[var(--color-accent)]"
      aria-hidden
    >
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3.5 text-[var(--color-text-primary)] outline-none transition-colors placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-accent)]"
      />
    </label>
  );
}
