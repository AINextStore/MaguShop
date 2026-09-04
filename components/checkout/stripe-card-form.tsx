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
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CreatePm = (billing: {
  name: string;
  email: string;
  phone: string;
}) => Promise<string | null>;

const StripePmContext = createContext<{
  createPaymentMethod: CreatePm;
  error: string | null;
  ready: boolean;
} | null>(null);

const stripePromiseCache = new Map<string, Promise<Stripe | null>>();

function getStripe(publishableKey: string) {
  let promise = stripePromiseCache.get(publishableKey);
  if (!promise) {
    promise = loadStripe(publishableKey);
    stripePromiseCache.set(publishableKey, promise);
  }
  return promise;
}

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
    <StripePmContext.Provider
      value={{
        createPaymentMethod,
        error,
        ready: Boolean(stripe && elements),
      }}
    >
      {children}
    </StripePmContext.Provider>
  );
}

export function useStripePaymentMethod() {
  return useContext(StripePmContext);
}

/**
 * Mount Stripe Elements only after WooCommerce has provided the publishable key
 * (from WC Stripe gateway settings via checkout-options). Never uses Vercel env keys.
 *
 * CardElement uses deferred PaymentIntent mode: WooCommerce Stripe creates the
 * intent when Store API POST /checkout receives wc-stripe-payment-method +
 * wc-stripe-is-deferred-intent.
 */
export function StripeCheckoutProvider({
  children,
  enabled,
  publishableKey,
}: {
  children: ReactNode;
  enabled: boolean;
  publishableKey: string | null;
}) {
  const key = publishableKey?.trim() || "";
  const stripe = useMemo(
    () => (key.startsWith("pk_") ? getStripe(key) : null),
    [key],
  );
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!stripe) {
      setLoadError(false);
      return;
    }
    void stripe.then((instance) => {
      if (!cancelled && !instance) setLoadError(true);
    });
    return () => {
      cancelled = true;
    };
  }, [stripe]);

  // Do not mount Elements until WooCommerce has returned a publishable key.
  if (!enabled || !key || !stripe || loadError) {
    return <>{children}</>;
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
  const stripePm = useStripePaymentMethod();

  if (!stripePm) {
    return (
      <div className="rounded-[16px] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5 p-4 text-sm text-[var(--color-text-primary)]">
        Stripe Elements niso pripravljeni. Preverite publishable key v
        WooCommerce → Stripe (test mode).
      </div>
    );
  }

  if (!stripePm.ready) {
    return (
      <div className="rounded-[16px] border-[0.5px] border-[var(--color-border)] bg-white p-4">
        <p className="text-sm text-[var(--color-text-secondary)]">
          Nalagam kartično polje…
        </p>
      </div>
    );
  }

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
      {stripePm.error && (
        <p className="mt-2 text-sm text-[var(--color-warning)]">
          {stripePm.error}
        </p>
      )}
      <p className="mt-3 text-xs text-[var(--color-text-secondary)]">
        Varno plačilo prek Stripe – podatki kartice ne gredo na naš strežnik.
      </p>
    </div>
  );
}
