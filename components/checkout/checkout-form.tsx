"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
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
  const [shippingRatesLoading, setShippingRatesLoading] = useState(false);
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
    const shipping = selectedRate?.price ?? base.shipping;
    const paymentSurcharge =
      selectedPayment?.surcharge ?? getPaymentSurcharge(payment);

    return {
      ...base,
      shipping,
      paymentSurcharge,
      total: cart.subtotal + shipping + paymentSurcharge,
    };
  }, [cart.subtotal, payment, selectedPayment, selectedRate]);

  const loadShippingRates = useCallback(async () => {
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

    setShippingRatesLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/wc/shipping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await res.json()) as {
        rates?: ShippingRateOption[];
        paymentMethods?: PaymentMethodOption[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error ?? "Napaka pri pridobivanju možnosti dostave");
      }

      const rates = data.rates ?? [];
      const methods = data.paymentMethods ?? [];
      setShippingRates(rates);
      setPaymentMethods(methods);
      setShippingRateId((current) => {
        if (current && rates.some((rate) => rate.rateId === current)) {
          return current;
        }
        return rates[0]?.rateId ?? "";
      });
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
      setShippingRatesLoading(false);
    }
  }, [formData]);

  useEffect(() => {
    if (step !== 2) return;

    const timer = window.setTimeout(() => {
      void loadShippingRates();
    }, 400);

    return () => window.clearTimeout(timer);
  }, [step, loadShippingRates]);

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
      if (shippingRatesLoading) {
        return "Počakajte, da se izračunajo možnosti dostave.";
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

    const shippingMethod = selectedRate?.rateId;

    try {
      const res = await fetch("/api/wc/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          shippingMethod,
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
        throw new Error(data.error ?? "Checkout failed");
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
      <div className="card-premium rounded-3xl p-12 text-center">
        <p className="font-display text-xl font-bold text-brand-900">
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
                    ? "bg-brand-700 text-white shadow-md shadow-brand-700/30"
                    : "bg-brand-100 text-brand-400",
                  s.id < step && "cursor-pointer hover:bg-brand-600",
                )}
              >
                {step > s.id ? (
                  <Icon name="check" size={16} strokeWidth={2.5} />
                ) : (
                  s.id
                )}
              </button>
              <span
                className={cn(
                  "hidden text-sm font-medium sm:block",
                  step >= s.id ? "text-brand-900" : "text-brand-400",
                )}
              >
                {s.label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-1 h-0.5 flex-1 rounded",
                    step > s.id ? "bg-brand-500" : "bg-brand-100",
                  )}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>

        <div className="card-premium rounded-3xl p-6 md:p-8">
          {errorMessage && (
            <p className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-display text-xl font-bold text-brand-900">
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
              <h2 className="font-display text-xl font-bold text-brand-900">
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
                  <p className="text-sm font-medium text-brand-700">
                    Način dostave
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadShippingRates()}
                    disabled={shippingRatesLoading}
                    className="text-xs font-medium text-brand-500 hover:text-brand-700 disabled:opacity-50"
                  >
                    {shippingRatesLoading ? "Nalagam..." : "Osveži"}
                  </button>
                </div>

                {shippingRatesLoading && shippingRates.length === 0 ? (
                  <p className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm text-brand-600">
                    Izračunavam možnosti dostave...
                  </p>
                ) : shippingRates.length === 0 ? (
                  <p className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm text-brand-600">
                    Vnesite naslov in počakajte, da se prikažejo možnosti dostave.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {shippingRates.map((rate) => (
                      <label
                        key={rate.rateId}
                        className={cn(
                          "flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all",
                          shippingRateId === rate.rateId
                            ? "border-brand-500 bg-brand-50 shadow-sm"
                            : "border-brand-100 hover:border-brand-200",
                        )}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={rate.rateId}
                          checked={shippingRateId === rate.rateId}
                          onChange={() => setShippingRateId(rate.rateId)}
                          className="sr-only"
                        />
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                          <Icon name="package" size={20} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-brand-900">{rate.name}</p>
                          {rate.description && (
                            <p className="mt-0.5 text-sm text-brand-500">
                              {rate.description}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-brand-700">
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
                  disabled={shippingRatesLoading || !shippingRateId}
                  onClick={() => goToStep(3)}
                >
                  Nadaljuj na plačilo
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-display text-xl font-bold text-brand-900">
                Način plačila
              </h2>
              <div className="space-y-3">
                {paymentMethods.length === 0 ? (
                  <p className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm text-brand-600">
                    Možnosti plačila niso na voljo. Vrnite se na korak dostave in poskusite znova.
                  </p>
                ) : (
                  paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={cn(
                        "flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all",
                        payment === method.id
                          ? "border-brand-500 bg-brand-50 shadow-sm"
                          : "border-brand-100 hover:border-brand-200",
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
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon name={method.icon} size={20} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-brand-900">{method.label}</p>
                        {method.description && (
                          <p className="mt-0.5 text-sm text-brand-500">
                            {method.description}
                          </p>
                        )}
                      </div>
                      {payment === method.id && (
                        <Icon name="check" size={18} className="text-brand-600" />
                      )}
                    </label>
                  ))
                )}
              </div>

              {status === "error" && !errorMessage && (
                <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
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

              <p className="text-center text-xs text-brand-400">
                Varno oddajanje naročila prek WooCommerce
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="card-premium sticky top-24 rounded-3xl p-6">
          <h3 className="font-display text-lg font-bold text-brand-900">
            Povzetek naročila
          </h3>
          <ul className="mt-5 space-y-4">
            {cart.items.map((item) => (
              <li key={item.key} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-brand-50">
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
                  <p className="truncate text-sm font-medium text-brand-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-brand-500">× {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-brand-800">
                  {formatPrice(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-2 border-t border-brand-100 pt-4 text-sm">
            <div className="flex justify-between text-brand-500">
              <dt>Vmesna vsota</dt>
              <dd>{formatPrice(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-brand-500">
              <dt>Dostava</dt>
              <dd className="text-brand-600">
                {selectedRate
                  ? selectedRate.price <= 0
                    ? "Brezplačno"
                    : formatPrice(selectedRate.price)
                  : totals.shipping <= 0
                    ? "—"
                    : formatPrice(totals.shipping)}
              </dd>
            </div>
            {selectedRate && (
              <div className="text-xs text-brand-400">{selectedRate.name}</div>
            )}
            {totals.paymentSurcharge > 0 && (
              <div className="flex justify-between text-brand-500">
                <dt>Doplačilo ob prevzemu</dt>
                <dd>{formatPrice(totals.paymentSurcharge)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-brand-100 pt-3 font-display text-lg font-bold text-brand-900">
              <dt>Skupaj</dt>
              <dd>{formatPrice(totals.total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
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
      <span className="mb-2 block text-sm font-medium text-brand-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-brand-200/80 bg-white px-4 py-3.5 text-brand-900 outline-none transition-all placeholder:text-brand-300 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
      />
    </label>
  );
}
