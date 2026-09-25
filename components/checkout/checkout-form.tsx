"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  PaymentLogo,
  ShippingLogo,
} from "@/components/checkout/method-logos";
import { Button } from "@/components/ui/button";
import { FREE_SHIPPING_THRESHOLD, PAYMENT_METHODS } from "@/config/shipping";
import { useCart } from "@/hooks/use-cart";
import { isPreviewRateId } from "@/lib/commerce/checkout-rates";
import type {
  PaymentMethodOption,
  ShippingRateOption,
  StoreCheckoutTotals,
} from "@/lib/woocommerce/types";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import { PaymentMethodsBar } from "@/components/trust/payment-methods-bar";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  city: string;
};

type CheckoutOptionsResponse = {
  rates?: ShippingRateOption[];
  paymentMethods?: PaymentMethodOption[];
  selectedShippingRateId?: string | null;
  totals?: StoreCheckoutTotals;
  error?: string;
  warning?: string;
};

function isStripeMethod(id: string) {
  return (
    id === "stripe" ||
    id.includes("stripe") ||
    id === "woocommerce_payments"
  );
}

function isPayPalMethod(id: string) {
  return id.includes("paypal") || id.includes("ppcp");
}

function configuredPaymentMethods(): PaymentMethodOption[] {
  return PAYMENT_METHODS.map((method) => ({
    id: method.wcId,
    label: method.label,
    description: method.description,
    icon: method.logo,
    surcharge: method.surcharge,
  }));
}

export function CheckoutForm() {
  const { cart, refreshCart } = useCart();

  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [shippingRates, setShippingRates] = useState<ShippingRateOption[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodOption[]>(
    configuredPaymentMethods,
  );
  const [storeTotals, setStoreTotals] = useState<StoreCheckoutTotals | null>(
    null,
  );
  const [ratesLoading, setRatesLoading] = useState(true);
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

  const selectedRate = shippingRates.find((r) => r.rateId === shippingRateId);
  const selectedPayment = paymentMethods.find((m) => m.id === payment);
  const stripeSelected = isStripeMethod(payment);
  const paypalSelected = isPayPalMethod(payment);

  const subtotal = storeTotals?.subtotal ?? cart.subtotal;
  const totalsMatchRate =
    !selectedRate ||
    !storeTotals ||
    Math.abs(storeTotals.shipping - selectedRate.price) < 0.001;
  const shippingPrice = totalsMatchRate
    ? (storeTotals?.shipping ?? selectedRate?.price ?? 0)
    : selectedRate.price;
  const fees =
    storeTotals && storeTotals.fees > 0
      ? storeTotals.fees
      : (selectedPayment?.surcharge ?? 0);
  const total =
    totalsMatchRate && storeTotals
      ? storeTotals.total
      : subtotal + shippingPrice + fees;
  const qualifiesFreeShipping = shippingPrice <= 0 && shippingRates.length > 0;

  // Gateways only — does not wait for the Store API cart rebuild.
  useEffect(() => {
    if (cart.items.length === 0) return;
    let cancelled = false;

    void (async () => {
      try {
        const res = await fetch("/api/wc/payment-methods/", {
          cache: "no-store",
        });
        const data = (await res.json()) as CheckoutOptionsResponse;
        if (!cancelled && res.ok && data.paymentMethods?.length) {
          applyPayments(data.paymentMethods);
        }
      } catch {
        // Configured methods stay visible.
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per cart size
  }, [cart.itemCount]);

  useEffect(() => {
    if (cart.items.length === 0) return;
    let cancelled = false;

    let hadCache = false;
    try {
      const raw = sessionStorage.getItem("magushop_checkout_rates");
      if (raw) {
        const cached = JSON.parse(raw) as {
          rates?: ShippingRateOption[];
          totals?: StoreCheckoutTotals;
          rateId?: string;
        };
        if (cached.rates?.length) {
          hadCache = true;
          setRatesLoading(false);
          setShippingRates(cached.rates);
          if (cached.totals) setStoreTotals(cached.totals);
          if (cached.rateId) setShippingRateId(cached.rateId);
        }
      }
    } catch {
      // Ignore a broken cache.
    }

    async function hydrate() {
      if (!hadCache) setRatesLoading(true);
      try {
        const res = await fetch("/api/wc/checkout-options/", {
          cache: "no-store",
        });
        const data = (await res.json()) as CheckoutOptionsResponse;
        if (cancelled) return;

        if (!res.ok) {
          setErrorMessage(
            data.error ?? "Ni bilo mogoče naložiti možnosti naročila.",
          );
          return;
        }

        applyOptions(data);
      } catch {
        if (!cancelled) {
          setErrorMessage("Napaka pri povezavi z WooCommerce.");
        }
      } finally {
        if (!cancelled) setRatesLoading(false);
      }
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- cart identity only
  }, [cart.subtotal, cart.itemCount]);

  // Re-sync only when shipping zone inputs change (not on every name/email keystroke).
  useEffect(() => {
    const addressReady =
      formData.address.trim().length > 3 &&
      formData.postcode.trim().length >= 4 &&
      formData.city.trim().length > 1;

    if (!addressReady || ratesLoading) return;

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/wc/checkout-options/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            shippingRateId: shippingRateId || undefined,
          }),
        });
        const data = (await res.json()) as CheckoutOptionsResponse;
        if (!cancelled && res.ok) applyOptions(data);
      } catch {
        // Keep current options.
      }
    }, 800);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- zone fields only
  }, [formData.address, formData.postcode, formData.city]);

  function applyPayments(methods: PaymentMethodOption[]) {
    setPaymentMethods(methods);
    setPayment((current) => {
      if (current && methods.some((m) => m.id === current)) return current;
      if (current.includes("paypal") || current.includes("ppcp")) {
        const pp = methods.find(
          (m) => m.id.includes("paypal") || m.id.includes("ppcp"),
        );
        if (pp) return pp.id;
      }
      if (current && isStripeMethod(current)) {
        const stripe = methods.find((m) => isStripeMethod(m.id));
        if (stripe) return stripe.id;
      }
      const cod = methods.find((m) => m.id === "cod");
      return cod?.id ?? methods[0]?.id ?? "";
    });
  }

  function applyOptions(data: CheckoutOptionsResponse) {
    const rates = data.rates ?? [];
    const methods = data.paymentMethods ?? [];

    setShippingRates(rates);
    if (methods.length) applyPayments(methods);
    if (data.totals) setStoreTotals(data.totals);
    try {
      sessionStorage.setItem(
        "magushop_checkout_rates",
        JSON.stringify({
          rates,
          totals: data.totals ?? null,
          rateId: data.selectedShippingRateId ?? rates[0]?.rateId ?? "",
        }),
      );
    } catch {
      // Private mode can reject storage.
    }

    if (rates.length) {
      setShippingRateId((current) => {
        if (
          data.selectedShippingRateId &&
          rates.some((r) => r.rateId === data.selectedShippingRateId)
        ) {
          return data.selectedShippingRateId;
        }
        if (current && rates.some((r) => r.rateId === current)) return current;
        return rates[0].rateId;
      });
    }

  }

  async function selectShipping(rateId: string) {
    setShippingRateId(rateId);
    if (isPreviewRateId(rateId)) return;

    setErrorMessage("");
    try {
      const rate = shippingRates.find((item) => item.rateId === rateId);
      const res = await fetch("/api/wc/checkout-options/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          shippingRateId: rateId,
          packageId: rate?.packageId,
          rateOnly: true,
        }),
      });
      const data = (await res.json()) as CheckoutOptionsResponse;
      if (!res.ok) return;
      applyOptions(data);
    } catch {
      // Keep current selection.
    }
  }

  function updateField(name: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function validate(): string | null {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      return "Vnesite ime in priimek.";
    }
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      return "Vnesite veljaven e-poštni naslov.";
    }
    if (!formData.phone.trim()) return "Vnesite telefonsko številko.";
    if (
      !formData.address.trim() ||
      !formData.postcode.trim() ||
      !formData.city.trim()
    ) {
      return "Vnesite celoten naslov za dostavo.";
    }
    if (!shippingRateId || isPreviewRateId(shippingRateId)) {
      return ratesLoading
        ? "Počakajte trenutek – nalagam možnosti dostave."
        : "Izberite način dostave.";
    }
    if (!payment) return "Izberite način plačila.";
    return null;
  }

  if (cart.items.length === 0) {
    return (
      <div className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-10 text-center">
        <p className="text-lg font-bold text-[var(--color-text-primary)]">
          Košarica je prazna
        </p>
        <Link
          href="/trgovina/"
          className="mt-4 inline-block text-sm font-semibold text-[var(--color-accent)]"
        >
          Nazaj v trgovino →
        </Link>
      </div>
    );
  }

  return (
    <CheckoutFormInner
      cart={cart}
      refreshCart={refreshCart}
      formData={formData}
      updateField={updateField}
      validate={validate}
      status={status}
      setStatus={setStatus}
      errorMessage={errorMessage}
      setErrorMessage={setErrorMessage}
      shippingRates={shippingRates}
      paymentMethods={paymentMethods}
      ratesLoading={ratesLoading}
      shippingRateId={shippingRateId}
      selectShipping={selectShipping}
      payment={payment}
      setPayment={setPayment}
      selectedRate={selectedRate}
      stripeSelected={stripeSelected}
      paypalSelected={paypalSelected}
      qualifiesFreeShipping={qualifiesFreeShipping}
      subtotal={subtotal}
      shippingPrice={shippingPrice}
      fees={fees}
      total={total}
    />
  );
}

function CheckoutFormInner({
  cart,
  refreshCart,
  formData,
  updateField,
  validate,
  status,
  setStatus,
  errorMessage,
  setErrorMessage,
  shippingRates,
  paymentMethods,
  ratesLoading,
  shippingRateId,
  selectShipping,
  payment,
  setPayment,
  selectedRate,
  stripeSelected,
  paypalSelected,
  qualifiesFreeShipping,
  subtotal,
  shippingPrice,
  fees,
  total,
}: {
  cart: ReturnType<typeof useCart>["cart"];
  refreshCart: () => Promise<void>;
  formData: FormData;
  updateField: (name: keyof FormData, value: string) => void;
  validate: () => string | null;
  status: "idle" | "loading" | "error";
  setStatus: (s: "idle" | "loading" | "error") => void;
  errorMessage: string;
  setErrorMessage: (m: string) => void;
  shippingRates: ShippingRateOption[];
  paymentMethods: PaymentMethodOption[];
  ratesLoading: boolean;
  shippingRateId: string;
  selectShipping: (id: string) => void;
  payment: string;
  setPayment: (id: string) => void;
  selectedRate?: ShippingRateOption;
  stripeSelected: boolean;
  paypalSelected: boolean;
  qualifiesFreeShipping: boolean;
  subtotal: number;
  shippingPrice: number;
  fees: number;
  total: number;
}) {
  async function handleSubmit() {
    const error = validate();
    if (error) {
      setErrorMessage(error);
      setStatus("error");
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

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }

      await refreshCart();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Napaka pri oddaji. Preverite podatke in poskusite znova.",
      );
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
      <div className="space-y-5 lg:col-span-3">
        <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7">
          <h2 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Kontakt in dostava
          </h2>
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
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
            <Field
              label="E-pošta"
              value={formData.email}
              onChange={(v) => updateField("email", v)}
              type="email"
              required
            />
            <Field
              label="Telefon"
              value={formData.phone}
              onChange={(v) => updateField("phone", v)}
              type="tel"
              required
            />
            <div className="sm:col-span-2">
              <Field
                label="Naslov"
                value={formData.address}
                onChange={(v) => updateField("address", v)}
                required
              />
            </div>
            <Field
              label="Poštna številka"
              value={formData.postcode}
              onChange={(v) => updateField("postcode", v)}
              required
            />
            <Field
              label="Kraj"
              value={formData.city}
              onChange={(v) => updateField("city", v)}
              required
            />
          </div>
        </section>

        <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
              Način dostave
            </h2>
            {ratesLoading && (
              <span className="text-[11px] font-medium text-[var(--color-text-secondary)]">
                Posodabljam…
              </span>
            )}
          </div>

          {qualifiesFreeShipping ? (
            <p className="mt-3 rounded-[14px] bg-[var(--color-accent)]/8 px-4 py-3 text-sm font-medium text-[var(--color-accent)]">
              Dostava je brezplačna.
            </p>
          ) : subtotal < FREE_SHIPPING_THRESHOLD ? (
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
              Še {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} do
              brezplačne dostave.
            </p>
          ) : null}

          <div className="mt-4 space-y-2.5">
            {shippingRates.length === 0 ? (
              ratesLoading ? (
                <div className="space-y-2.5" aria-busy="true" aria-live="polite">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Nalagam možnosti dostave…
                  </p>
                  <div className="h-16 animate-pulse rounded-[16px] bg-[var(--color-background-subtle)]" />
                  <div className="h-16 animate-pulse rounded-[16px] bg-[var(--color-background-subtle)]" />
                </div>
              ) : (
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Ni možnosti dostave. Preverite cone dostave v WooCommerce.
                </p>
              )
            ) : (
              shippingRates.map((rate) => (
                <label
                  key={rate.rateId}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-[16px] border-[0.5px] p-4 transition-colors",
                    shippingRateId === rate.rateId
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                      : "border-[var(--color-border)] hover:border-[var(--color-accent)]/40",
                  )}
                >
                  <input
                    type="radio"
                    name="shipping"
                    value={rate.rateId}
                    checked={shippingRateId === rate.rateId}
                    onChange={() => selectShipping(rate.rateId)}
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
                    {rate.price <= 0 ? "Brezplačno" : formatPrice(rate.price)}
                  </span>
                </label>
              ))
            )}
          </div>
        </section>

        <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7">
          <h2 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Način plačila
          </h2>
          <div className="mt-4 space-y-2.5">
            {paymentMethods.length === 0 ? (
              <p className="text-sm text-[var(--color-text-secondary)]">
                {ratesLoading
                  ? "Nalagam načine plačila…"
                  : "Ni omogočenih načinov plačila. Preverite WooCommerce → Plačila."}
              </p>
            ) : (
              paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-[16px] border-[0.5px] p-4 transition-colors",
                    payment === method.id
                      ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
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

          {stripeSelected && (
            <p className="mt-4 rounded-[14px] bg-[var(--color-background-subtle)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
              Po oddaji vas preusmerimo na varno Stripe stran, kjer potrdite
              plačilo s kartico.
            </p>
          )}

          {paypalSelected && (
            <p className="mt-4 rounded-[14px] bg-[var(--color-background-subtle)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
              Po oddaji vas preusmerimo na PayPal, kjer varno potrdite plačilo.
            </p>
          )}
        </section>

        {errorMessage && (
          <p className="rounded-[14px] border border-[var(--color-warning)]/20 bg-[var(--color-warning)]/5 p-4 text-sm text-[var(--color-warning)]">
            {errorMessage}
          </p>
        )}

        <Button
          fullWidth
          size="lg"
          disabled={status === "loading" || ratesLoading}
          onClick={() => void handleSubmit()}
        >
          {status === "loading"
            ? paypalSelected
              ? "Preusmerjam na PayPal…"
              : stripeSelected
                ? "Preusmerjam na plačilo…"
                : "Oddajam naročilo…"
            : paypalSelected
              ? "Nadaljuj na PayPal"
              : stripeSelected
                ? "Nadaljuj na plačilo"
                : "Kupi zdaj"}
        </Button>
      </div>

      <div className="lg:col-span-2">
        <div className="sticky top-24 rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background-subtle)] p-6">
          <h3 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Povzetek
          </h3>
          <ul className="mt-5 space-y-3">
            {cart.items.map((item) => (
              <li key={item.key} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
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
                  <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-bold text-[var(--color-text-primary)]">
                  {formatPrice(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Vmesna vsota</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Dostava</dt>
              <dd className="font-semibold text-[var(--color-accent)]">
                {selectedRate || storeTotalsReady(shippingRates)
                  ? shippingPrice <= 0
                    ? "Brezplačno"
                    : formatPrice(shippingPrice)
                  : "—"}
              </dd>
            </div>
            {fees > 0 && (
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <dt>Doplačilo</dt>
                <dd>{formatPrice(fees)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-[var(--color-border)] pt-3 text-lg font-bold text-[var(--color-text-primary)]">
              <dt>Skupaj</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <ul className="mt-5 space-y-2 text-xs text-[var(--color-text-secondary)]">
            <li className="flex items-center gap-2">
              <TrustCheck />
              Varno oddajanje naročila
            </li>
            <li className="flex items-center gap-2">
              <TrustCheck />
              14-dnevno vračilo
            </li>
            <li className="flex items-center gap-2">
              <TrustCheck />
              Pošiljanje v 1–2 dneh
            </li>
          </ul>

          <PaymentMethodsBar className="mt-5" />
        </div>
      </div>
    </div>
  );
}

function storeTotalsReady(rates: ShippingRateOption[]) {
  return rates.length > 0;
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
        className="w-full rounded-xl border-[0.5px] border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-accent)]"
      />
    </label>
  );
}
