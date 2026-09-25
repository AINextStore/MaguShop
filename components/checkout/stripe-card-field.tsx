"use client";

import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe, type StripeCardElement } from "@stripe/stripe-js";
import { forwardRef, useImperativeHandle, useMemo } from "react";

export type StripeBillingDetails = {
  name: string;
  email: string;
  phone: string;
  address: {
    line1: string;
    postal_code: string;
    city: string;
    country: string;
  };
};

export type StripeCardHandle = {
  confirm: (
    clientSecret: string,
    billing: StripeBillingDetails,
  ) => Promise<{ paymentIntentId: string }>;
};

const CARD_STYLE = {
  style: {
    base: {
      fontSize: "16px",
      color: "#171717",
      fontFamily: "inherit",
      "::placeholder": { color: "#8a8478" },
    },
    invalid: { color: "#b42318" },
  },
};

const CARD_ERRORS: Record<string, string> = {
  card_declined: "Kartica je bila zavrnjena. Poskusite z drugo kartico.",
  expired_card: "Kartica je potekla.",
  incorrect_cvc: "CVC ni pravilen.",
  incomplete_number: "Vnesite številko kartice.",
  incomplete_expiry: "Vnesite datum veljavnosti.",
  incomplete_cvc: "Vnesite CVC.",
  processing_error: "Plačila trenutno ni mogoče obdelati. Poskusite znova.",
};

function cardErrorMessage(code: string | undefined, fallback: string) {
  if (code && CARD_ERRORS[code]) return CARD_ERRORS[code];
  return fallback || "Plačilo s kartico ni uspelo.";
}

const CardEntry = forwardRef<StripeCardHandle>(function CardEntry(_, ref) {
  const stripe = useStripe();
  const elements = useElements();

  useImperativeHandle(ref, () => ({
    async confirm(clientSecret, billing) {
      if (!stripe || !elements) {
        throw new Error("Vnos kartice se še nalaga. Počakajte trenutek.");
      }
      const card = elements.getElement(CardElement) as StripeCardElement | null;
      if (!card) {
        throw new Error("Vnesite podatke kartice.");
      }

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: billing,
        },
      });

      if (result.error) {
        throw new Error(
          cardErrorMessage(result.error.code, result.error.message ?? ""),
        );
      }

      const intent = result.paymentIntent;
      if (!intent || (intent.status !== "succeeded" && intent.status !== "processing")) {
        throw new Error("Plačilo ni bilo potrjeno.");
      }

      return { paymentIntentId: intent.id };
    },
  }));

  return (
    <div className="rounded-[14px] border-[0.5px] border-[var(--color-border)] bg-white px-4 py-3.5">
      <CardElement options={CARD_STYLE} />
    </div>
  );
});

export const StripeCardField = forwardRef<
  StripeCardHandle,
  { publishableKey: string }
>(function StripeCardField({ publishableKey }, ref) {
  const stripePromise = useMemo(
    () => loadStripe(publishableKey, { locale: "sl" }),
    [publishableKey],
  );

  return (
    <div className="mt-4 space-y-2">
      <p className="text-sm font-semibold text-[var(--color-text-primary)]">
        Podatki kartice
      </p>
      <Elements stripe={stripePromise} options={{ locale: "sl" }}>
        <CardEntry ref={ref} />
      </Elements>
      <p className="text-xs text-[var(--color-text-secondary)]">
        Številko kartice vnesete tukaj. Plačilo se zaključi na tej strani.
      </p>
    </div>
  );
});
