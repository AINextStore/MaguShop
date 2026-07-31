"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  PaymentLogo,
  ShippingLogo,
} from "@/components/checkout/method-logos";
import {
  StripeCardForm,
  StripeCheckoutProvider,
  useStripePaymentMethod,
} from "@/components/checkout/stripe-card-form";
import { Button } from "@/components/ui/button";
import { FREE_SHIPPING_THRESHOLD } from "@/config/shipping";
import { useCart } from "@/hooks/use-cart";
import {
  getInstantShippingRates,
  isPreviewRateId,
} from "@/lib/commerce/checkout-rates";
import {
  calculateOrderTotals,
  getPaymentSurcharge,
} from "@/lib/commerce/shipping";
import { getFallbackPaymentMethods } from "@/lib/woocommerce/payment-gateways";
import type {
  PaymentMethodOption,
  ShippingRateOption,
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

export function CheckoutForm() {
  const { cart, refreshCart } = useCart();
  const instantRates = useMemo(
    () => getInstantShippingRates(cart.subtotal),
    [cart.subtotal],
  );
  const instantPayments = useMemo(() => getFallbackPaymentMethods(), []);

  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [shippingRates, setShippingRates] =
    useState<ShippingRateOption[]>(instantRates);
  const [paymentMethods, setPaymentMethods] =
    useState<PaymentMethodOption[]>(instantPayments);
  const [hydrating, setHydrating] = useState(true);
  const [shippingRateId, setShippingRateId] = useState(
    instantRates[0]?.rateId ?? "",
  );
  const [payment, setPayment] = useState(
    () =>
      instantPayments.find((m) => m.id === "cod")?.id ??
      instantPayments[0]?.id ??
      "",
  );
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postcode: "",
    city: "",
  });

  // Keep instant rates in sync when cart total crosses the free-shipping line.
  useEffect(() => {
    if (!hydrating) return;
    setShippingRates(instantRates);
    setShippingRateId(instantRates[0]?.rateId ?? "");
  }, [instantRates, hydrating]);

  const selectedRate = shippingRates.find((r) => r.rateId === shippingRateId);
  const selectedPayment = paymentMethods.find((m) => m.id === payment);
  const stripeSelected = isStripeMethod(payment);
  const paypalSelected = isPayPalMethod(payment);
  const qualifiesFreeShipping = cart.subtotal >= FREE_SHIPPING_THRESHOLD;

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

  // Hydrate real WooCommerce rates in the background — UI already visible.
  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      setHydrating(true);
      try {
        const res = await fetch("/api/wc/checkout-options/", {
          cache: "no-store",
        });
        const data = (await res.json()) as {
          rates?: ShippingRateOption[];
          paymentMethods?: PaymentMethodOption[];
          selectedShippingRateId?: string | null;
          error?: string;
        };
        if (!res.ok || cancelled) {
          if (!res.ok && !cancelled) {
            // Keep instant options; don't block checkout UI.
            console.warn(data.error);
          }
          return;
        }

        const rates = data.rates ?? [];
        const methods = data.paymentMethods ?? [];
        if (rates.length) {
          setShippingRates(rates);
          setShippingRateId(
            data.selectedShippingRateId &&
              rates.some((r) => r.rateId === data.selectedShippingRateId)
              ? data.selectedShippingRateId
              : rates[0].rateId,
          );
        }
        if (methods.length) {
          setPaymentMethods(methods);
          setPayment((current) => {
            if (current && methods.some((m) => m.id === current)) return current;
            // Prefer matching gateway family (cod / paypal / stripe)
            if (current.includes("paypal") || current.includes("ppcp")) {
              const pp = methods.find(
                (m) => m.id.includes("paypal") || m.id.includes("ppcp"),
              );
              if (pp) return pp.id;
            }
            const cod = methods.find((m) => m.id === "cod");
            return cod?.id ?? methods[0]?.id ?? "";
          });
        }
      } catch {
        // Keep instant options.
      } finally {
        if (!cancelled) setHydrating(false);
      }
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, [cart.subtotal]);

  async function selectShipping(rateId: string) {
    setShippingRateId(rateId);
    if (isPreviewRateId(rateId)) return;

    setErrorMessage("");
    try {
      const res = await fetch("/api/wc/checkout-options/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, shippingRateId: rateId }),
      });
      const data = (await res.json()) as {
        rates?: ShippingRateOption[];
        paymentMethods?: PaymentMethodOption[];
        error?: string;
      };
      if (!res.ok) return;
      if (data.rates?.length) setShippingRates(data.rates);
      if (data.paymentMethods?.length) {
        setPaymentMethods(data.paymentMethods);
        setPayment((current) => {
          if (current && data.paymentMethods!.some((m) => m.id === current)) {
            return current;
          }
          const cod = data.paymentMethods!.find((m) => m.id === "cod");
          return cod?.id ?? data.paymentMethods![0]?.id ?? "";
        });
      }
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
      return hydrating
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
    <StripeCheckoutProvider enabled={stripeSelected}>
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
        hydrating={hydrating}
        shippingRateId={shippingRateId}
        selectShipping={selectShipping}
        payment={payment}
        setPayment={setPayment}
        selectedRate={selectedRate}
        stripeSelected={stripeSelected}
        paypalSelected={paypalSelected}
        qualifiesFreeShipping={qualifiesFreeShipping}
        totals={totals}
      />
    </StripeCheckoutProvider>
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
  hydrating,
  shippingRateId,
  selectShipping,
  payment,
  setPayment,
  selectedRate,
  stripeSelected,
  paypalSelected,
  qualifiesFreeShipping,
  totals,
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
  hydrating: boolean;
  shippingRateId: string;
  selectShipping: (id: string) => void;
  payment: string;
  setPayment: (id: string) => void;
  selectedRate?: ShippingRateOption;
  stripeSelected: boolean;
  paypalSelected: boolean;
  qualifiesFreeShipping: boolean;
  totals: {
    subtotal: number;
    shipping: number;
    paymentSurcharge: number;
    total: number;
  };
}) {
  const stripePm = useStripePaymentMethod();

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
      let stripePaymentMethodId: string | undefined;

      if (stripeSelected) {
        if (!stripePm) {
          throw new Error(
            "Stripe ni pripravljen. Preverite NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.",
          );
        }
        const pmId = await stripePm.createPaymentMethod({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
        });
        if (!pmId) {
          throw new Error(
            stripePm.error ?? "Vnesite veljavne podatke kartice.",
          );
        }
        stripePaymentMethodId = pmId;
      }

      const res = await fetch("/api/wc/checkout/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          shippingRateId,
          payment,
          stripePaymentMethodId,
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
            {hydrating && (
              <span className="text-[11px] font-medium text-[var(--color-text-secondary)]">
                Posodabljam…
              </span>
            )}
          </div>

          {qualifiesFreeShipping ? (
            <p className="mt-3 rounded-[14px] bg-[var(--color-accent)]/8 px-4 py-3 text-sm font-medium text-[var(--color-accent)]">
              Naročilo nad {FREE_SHIPPING_THRESHOLD} € — dostava je brezplačna.
            </p>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
              Še {formatPrice(FREE_SHIPPING_THRESHOLD - cart.subtotal)} do
              brezplačne dostave.
            </p>
          )}

          <div className="mt-4 space-y-2.5">
            {shippingRates.map((rate) => (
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
            ))}
          </div>
        </section>

        <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7">
          <h2 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Način plačila
          </h2>
          <div className="mt-4 space-y-2.5">
            {paymentMethods.length === 0 ? (
              <p className="text-sm text-[var(--color-text-secondary)]">
                Ni omogočenih načinov plačila. Preverite WooCommerce → Plačila.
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
            <div className="mt-4">
              <StripeCardForm />
            </div>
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
          disabled={status === "loading"}
          onClick={() => void handleSubmit()}
        >
          {status === "loading"
            ? paypalSelected
              ? "Preusmerjam na PayPal…"
              : "Oddajam naročilo…"
            : paypalSelected
              ? "Nadaljuj na PayPal"
              : "Oddaj naročilo"}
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
              <dd>{formatPrice(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Dostava</dt>
              <dd className="font-semibold text-[var(--color-accent)]">
                {selectedRate
                  ? selectedRate.price <= 0
                    ? "Brezplačno"
                    : formatPrice(selectedRate.price)
                  : "—"}
              </dd>
            </div>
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
