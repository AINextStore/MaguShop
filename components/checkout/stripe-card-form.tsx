"use client";

import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe, type Stripe } from "@stripe/stripe-js";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "";

let stripePromise: Promise<Stripe | null> | null = null;

function getStripe() {
  if (!publishableKey) return null;
  if (!stripePromise) stripePromise = loadStripe(publishableKey);
  return stripePromise;
}

type CreatePm = (billing: {
  name: string;
  email: string;
  phone: string;
}) => Promise<string | null>;

const StripePmContext = createContext<{
  createPaymentMethod: CreatePm;
  error: string | null;
} | null>(null);

function StripePmProvider({ children }: { children: ReactNode }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);

  const createPaymentMethod = useCallback<CreatePm>(
    async (billing) => {
      if (!stripe || !elements) {
        setError("Stripe še ni pripravljen. Počakajte trenutek.");
        return null;
      }

      const card = elements.getElement(CardElement);
      if (!card) {
        setError("Obrazec za kartico ni naložen.");
        return null;
      }

      const result = await stripe.createPaymentMethod({
        type: "card",
        card,
        billing_details: {
          name: billing.name,
          email: billing.email,
          phone: billing.phone,
        },
      });

      if (result.error || !result.paymentMethod) {
        setError(result.error?.message ?? "Kartice ni bilo mogoče obdelati.");
        return null;
      }

      setError(null);
      return result.paymentMethod.id;
    },
    [stripe, elements],
  );

  return (
    <StripePmContext.Provider value={{ createPaymentMethod, error }}>
      {children}
    </StripePmContext.Provider>
  );
}

export function useStripePaymentMethod() {
  return useContext(StripePmContext);
}

export function StripeCheckoutProvider({
  children,
  enabled,
}: {
  children: ReactNode;
  enabled: boolean;
}) {
  const stripe = useMemo(() => getStripe(), []);

  if (!enabled) {
    return <>{children}</>;
  }

  if (!publishableKey || !stripe) {
    return (
      <>
        <div className="mb-4 rounded-[16px] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5 p-4 text-sm text-[var(--color-text-primary)]">
          Za kartično plačilo dodajte{" "}
          <code className="text-xs">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> v
          Vercel (isti publishable key kot v WooCommerce → Stripe).
        </div>
        {children}
      </>
    );
  }

  return (
    <Elements
      stripe={stripe}
      options={{
        appearance: {
          theme: "stripe",
          variables: {
            colorPrimary: "#3D6B5C",
            borderRadius: "12px",
            fontFamily: "Fira Sans, system-ui, sans-serif",
          },
        },
      }}
    >
      <StripePmProvider>{children}</StripePmProvider>
    </Elements>
  );
}

export function StripeCardForm() {
  return (
    <div className="rounded-[16px] border-[0.5px] border-[var(--color-border)] bg-white p-4">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
        Podatki kartice
      </p>
      <CardElement
        options={{
          hidePostalCode: true,
          style: {
            base: {
              fontSize: "16px",
              color: "#111111",
              fontFamily: "Fira Sans, system-ui, sans-serif",
              "::placeholder": { color: "#6B6963" },
            },
            invalid: { color: "#B04A3E" },
          },
        }}
      />
      <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
        Varno plačilo prek Stripe – podatki kartice ne gredo na naš strežnik.
      </p>
    </div>
  );
}

export function hasStripePublishableKey() {
  return Boolean(publishableKey);
}
