"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  PaymentLogo,
  ShippingLogo,
} from "@/components/checkout/method-logos";
import {
  StripeCardField,
  type StripeCardHandle,
} from "@/components/checkout/stripe-card-field";
import { Button } from "@/components/ui/button";
import { FREE_SHIPPING_THRESHOLD, PAYMENT_METHODS } from "@/config/shipping";
import { useCart } from "@/hooks/use-cart";
import {
  LOCAL_SHIPPING_RATE_ID,
  singleShippingOption,
} from "@/lib/commerce/checkout-rates";
import type { PaymentMethodOption } from "@/lib/woocommerce/types";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";
import { CouponField } from "@/components/cart/coupon-field";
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
  paymentMethods?: PaymentMethodOption[];
  stripePublishableKey?: string | null;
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

/**
 * `standalone` is set on the /checkout page: the terms box starts unticked
 * and phones see the total right above the buy button. The landing pages
 * embed the form without it and keep their own behaviour.
 */
export function CheckoutForm({ standalone = false }: { standalone?: boolean }) {
  const { cart, refreshCart } = useCart();

  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodOption[]>(
    configuredPaymentMethods,
  );
  const [payment, setPayment] = useState("");
  const [stripePublishableKey, setStripePublishableKey] = useState<string | null>(
    null,
  );
  const [paymentsLoaded, setPaymentsLoaded] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postcode: "",
    city: "",
  });

  const shipping = singleShippingOption(
    cart.subtotal,
    cart.coupon?.freeShipping === true,
  );
  const selectedPayment = paymentMethods.find((m) => m.id === payment);
  const stripeSelected = isStripeMethod(payment);
  const paypalSelected = isPayPalMethod(payment);

  const subtotal = cart.subtotal;
  const discount = cart.discount ?? 0;
  const shippingPrice = shipping.price;
  const fees = selectedPayment?.surcharge ?? 0;
  const total = Math.max(0, subtotal - discount) + shippingPrice + fees;
  const qualifiesFreeShipping = shippingPrice <= 0;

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
        if (!cancelled && data.stripePublishableKey) {
          setStripePublishableKey(data.stripePublishableKey);
        }
      } catch {
        // Configured methods stay visible.
      } finally {
        if (!cancelled) setPaymentsLoaded(true);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per cart size
  }, [cart.itemCount]);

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
      standalone={standalone}
      cart={cart}
      refreshCart={refreshCart}
      formData={formData}
      updateField={updateField}
      validate={validate}
      status={status}
      setStatus={setStatus}
      errorMessage={errorMessage}
      setErrorMessage={setErrorMessage}
      shipping={shipping}
      paymentMethods={paymentMethods}
      payment={payment}
      setPayment={setPayment}
      stripeSelected={stripeSelected}
      stripePublishableKey={stripePublishableKey}
      paymentsLoaded={paymentsLoaded}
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
  standalone,
  cart,
  refreshCart,
  formData,
  updateField,
  validate,
  status,
  setStatus,
  errorMessage,
  setErrorMessage,
  shipping,
  paymentMethods,
  payment,
  setPayment,
  stripeSelected,
  stripePublishableKey,
  paymentsLoaded,
  paypalSelected,
  qualifiesFreeShipping,
  subtotal,
  shippingPrice,
  fees,
  total,
}: {
  standalone: boolean;
  cart: ReturnType<typeof useCart>["cart"];
  refreshCart: () => Promise<void>;
  formData: FormData;
  updateField: (name: keyof FormData, value: string) => void;
  validate: () => string | null;
  status: "idle" | "loading" | "error";
  setStatus: (s: "idle" | "loading" | "error") => void;
  errorMessage: string;
  setErrorMessage: (m: string) => void;
  shipping: ReturnType<typeof singleShippingOption>;
  paymentMethods: PaymentMethodOption[];
  payment: string;
  setPayment: (id: string) => void;
  stripeSelected: boolean;
  stripePublishableKey: string | null;
  paymentsLoaded: boolean;
  paypalSelected: boolean;
  qualifiesFreeShipping: boolean;
  subtotal: number;
  shippingPrice: number;
  fees: number;
  total: number;
}) {
  const stripeRef = useRef<StripeCardHandle>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(!standalone);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const pullAutofill = () => {
      const read = (fieldName: string) => {
        const el = form.elements.namedItem(fieldName);
        return el instanceof HTMLInputElement ? el.value.trim() : "";
      };
      const filled: Partial<FormData> = {
        firstName: read("fname"),
        lastName: read("lname"),
        email: read("email"),
        phone: read("phone"),
        address: read("address1"),
        postcode: read("zip"),
        city: read("city"),
      };
      (Object.keys(filled) as (keyof FormData)[]).forEach((key) => {
        const value = filled[key];
        if (value) updateField(key, value);
      });
    };

    pullAutofill();
    form.addEventListener("focusin", pullAutofill);
    const timers = [300, 1000, 2500].map((delay) =>
      window.setTimeout(pullAutofill, delay),
    );
    return () => {
      form.removeEventListener("focusin", pullAutofill);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
    // Browser autofill lands after paint; read it into React state once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit() {
    const error = validate();
    if (error) {
      setErrorMessage(error);
      setStatus("error");
      return;
    }
    if (!acceptedTerms) {
      setErrorMessage(
        "Pred oddajo naročila potrdite, da se strinjate s splošnimi pogoji poslovanja.",
      );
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
          shippingRateId: LOCAL_SHIPPING_RATE_ID,
          payment,
        }),
      });

      const data = (await res.json()) as {
        redirectUrl?: string;
        clientSecret?: string;
        orderId?: string;
        error?: string;
        message?: string;
      };

      if (!res.ok) {
        throw new Error(
          data.error ?? data.message ?? "Napaka pri oddaji naročila.",
        );
      }

      if (data.clientSecret && data.orderId) {
        if (!stripeRef.current) {
          throw new Error("Vnesite podatke kartice.");
        }
        const confirmed = await stripeRef.current.confirm(data.clientSecret, {
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          address: {
            line1: formData.address,
            postal_code: formData.postcode,
            city: formData.city,
            country: "SI",
          },
        });
        const done = await fetch("/api/wc/stripe-complete/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: data.orderId,
            paymentIntentId: confirmed.paymentIntentId,
          }),
        });
        const doneData = (await done.json()) as {
          redirectUrl?: string;
          error?: string;
        };
        if (!done.ok) {
          throw new Error(doneData.error ?? "Plačilo ni bilo potrjeno.");
        }
        window.location.href =
          doneData.redirectUrl ??
          `/narocilo-uspesno/?order=${encodeURIComponent(data.orderId)}`;
        return;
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
          <form
            ref={formRef}
            name="checkout"
            method="post"
            autoComplete="on"
            onSubmit={(event) => event.preventDefault()}
            className="relative mt-5 grid gap-3.5 sm:grid-cols-2"
          >
            <Field
              label="Ime"
              name="fname"
              autoComplete="given-name"
              placeholder="Vpišite ime"
              value={formData.firstName}
              onChange={(v) => updateField("firstName", v)}
              required
            />
            <Field
              label="Priimek"
              name="lname"
              autoComplete="family-name"
              placeholder="Vpišite priimek"
              value={formData.lastName}
              onChange={(v) => updateField("lastName", v)}
              required
            />
            <Field
              label="E-pošta"
              name="email"
              autoComplete="email"
              placeholder="Vpišite e-pošto"
              value={formData.email}
              onChange={(v) => updateField("email", v)}
              type="email"
              inputMode="email"
              required
            />
            <Field
              label="Telefon"
              name="phone"
              autoComplete="tel"
              placeholder="Vpišite telefon"
              value={formData.phone}
              onChange={(v) => updateField("phone", v)}
              type="tel"
              inputMode="tel"
              required
            />
            <div className="sm:col-span-2">
              <Field
                label="Naslov"
                name="address1"
                autoComplete="address-line1"
                placeholder="Vpišite ulico in hišno številko"
                value={formData.address}
                onChange={(v) => updateField("address", v)}
                required
              />
            </div>
            <Field
              label="Poštna številka"
              name="zip"
              autoComplete="postal-code"
              placeholder="Vpišite poštno številko"
              value={formData.postcode}
              onChange={(v) => updateField("postcode", v)}
              inputMode="numeric"
              required
            />
            <Field
              label="Kraj"
              name="city"
              autoComplete="address-level2"
              placeholder="Vpišite kraj"
              value={formData.city}
              onChange={(v) => updateField("city", v)}
              required
            />
            <input
              type="text"
              name="country"
              autoComplete="country"
              defaultValue="SI"
              tabIndex={-1}
              aria-hidden
              className="pointer-events-none absolute h-px w-px opacity-0"
            />
          </form>
        </section>

        <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7">
          <h2 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Dostava
          </h2>

          {qualifiesFreeShipping ? (
            <p className="mt-3 rounded-[14px] bg-[var(--color-accent)]/8 px-4 py-3 text-sm font-medium text-[var(--color-accent)]">
              Dostava je brezplačna.
            </p>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
              Še {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} do
              brezplačne dostave.
            </p>
          )}

          <div className="mt-4 flex items-center gap-4 rounded-[16px] border-[0.5px] border-[var(--color-accent)] bg-[var(--color-accent)]/5 p-4">
            <ShippingLogo id={shipping.rateId} name={shipping.name} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[var(--color-text-primary)]">
                {shipping.name}
              </p>
              <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                {shipping.description}
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-[var(--color-accent)]">
              {shippingPrice <= 0 ? "Brezplačno" : formatPrice(shippingPrice)}
            </span>
          </div>
        </section>

        <section className="rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-white p-6 md:p-7">
          <h2 className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
            Način plačila
          </h2>
          <div className="mt-4 space-y-2.5">
            {paymentMethods.length === 0 ? (
              <p className="text-sm text-[var(--color-text-secondary)]">
                Plačilo trenutno ni na voljo. Pokličite nas in naročilo uredimo po telefonu.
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

          {stripeSelected &&
            (stripePublishableKey ? (
              <StripeCardField
                ref={stripeRef}
                publishableKey={stripePublishableKey}
              />
            ) : (
              <p className="mt-4 rounded-[14px] bg-[var(--color-background-subtle)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
                {paymentsLoaded
                  ? "Plačilo s kartico trenutno ni na voljo. Izberite drug način plačila."
                  : "Nalagam vnos kartice…"}
              </p>
            ))}

          {paypalSelected && (
            <p className="mt-4 rounded-[14px] bg-[var(--color-background-subtle)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
              Po oddaji vas preusmerimo na PayPal, kjer varno potrdite plačilo.
            </p>
          )}
        </section>

        <label className="flex items-start gap-3 text-sm leading-snug text-[var(--color-text-secondary)]">
          <input
            type="checkbox"
            name="terms"
            checked={acceptedTerms}
            onChange={(event) => setAcceptedTerms(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
          />
          <span>
            Strinjam se s{" "}
            <Link
              href="/splosni-pogoji-poslovanja/"
              className="font-semibold text-[var(--color-accent)] underline-offset-2 hover:underline"
            >
              splošnimi pogoji poslovanja
            </Link>
            .
          </span>
        </label>

        {errorMessage && (
          <p className="rounded-[14px] border border-[var(--color-warning)]/20 bg-[var(--color-warning)]/5 p-4 text-sm text-[var(--color-warning)]">
            {errorMessage}
          </p>
        )}

        {standalone && (
          <p className="flex items-baseline justify-between rounded-[14px] bg-[var(--color-background-subtle)] px-4 py-3 text-sm text-[var(--color-text-secondary)] lg:hidden">
            <span>Skupaj za plačilo</span>
            <span className="text-lg font-bold text-[var(--color-text-primary)]">
              {formatPrice(total)}
            </span>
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
              : stripeSelected
                ? "Plačujem…"
                : "Oddajam naročilo…"
            : paypalSelected
              ? "Nadaljuj na PayPal"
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

          <div className="mt-5">
            <CouponField />
          </div>

          <dl className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Vmesna vsota</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {(cart.discount ?? 0) > 0 && (
              <div className="flex justify-between text-[var(--color-accent)]">
                <dt>Popust{cart.coupon?.code ? ` (${cart.coupon.code})` : ""}</dt>
                <dd>−{formatPrice(cart.discount ?? 0)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[var(--color-text-secondary)]">
              <dt>Dostava</dt>
              <dd className="font-semibold text-[var(--color-accent)]">
                {shippingPrice <= 0 ? "Brezplačno" : formatPrice(shippingPrice)}
              </dd>
            </div>
            {fees > 0 && (
              <div className="flex justify-between text-[var(--color-text-secondary)]">
                <dt>Doplačilo po povzetju</dt>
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
              Odprema v 1–2 delovnih dneh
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
  name,
  autoComplete,
  placeholder,
  value,
  onChange,
  type = "text",
  inputMode,
  required,
}: {
  label: string;
  name: string;
  autoComplete: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: "email" | "tel" | "numeric" | "text";
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[var(--color-text-primary)]">
        {label}
      </span>
      <input
        id={name}
        type={type}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        onInput={(e) => onChange(e.currentTarget.value)}
        className="w-full rounded-xl border-[0.5px] border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none transition placeholder:text-[var(--color-text-secondary)]/55 focus:border-[var(--color-accent)]"
      />
    </label>
  );
}
