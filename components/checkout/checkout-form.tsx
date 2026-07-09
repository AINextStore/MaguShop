"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils/format-price";
import { cn } from "@/lib/utils/cn";

const STEPS = [
  { id: 1, label: "Kontakt" },
  { id: 2, label: "Dostava" },
  { id: 3, label: "Plačilo" },
] as const;

const PAYMENT_METHODS = [
  { id: "card", label: "Kreditna kartica", icon: "💳" },
  { id: "paypal", label: "PayPal", icon: "🅿️" },
  { id: "bank", label: "Bančno nakazilo", icon: "🏦" },
];

export function CheckoutForm() {
  const { cart } = useCart();
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [payment, setPayment] = useState("card");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    postcode: "",
    city: "",
  });

  function updateField(name: string, value: string) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit() {
    setStatus("loading");
    try {
      const res = await fetch("/api/wc/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, payment }),
      });
      if (!res.ok) throw new Error("Checkout failed");
      const data = (await res.json()) as { redirectUrl?: string; message?: string };
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else if (data.message) {
        setStatus("idle");
        alert(data.message);
      }
    } catch {
      setStatus("error");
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
      {/* Form */}
      <div className="lg:col-span-3">
        {/* Steps */}
        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => s.id < step && setStep(s.id)}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all",
                  step >= s.id
                    ? "bg-brand-700 text-white shadow-md shadow-brand-700/30"
                    : "bg-brand-100 text-brand-400",
                  s.id < step && "cursor-pointer hover:bg-brand-600",
                )}
              >
                {step > s.id ? "✓" : s.id}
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
              <Button fullWidth size="lg" onClick={() => setStep(2)}>
                Nadaljuj na dostavo
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-display text-xl font-bold text-brand-900">
                Naslov za dostavo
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
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Nazaj
                </Button>
                <Button fullWidth size="lg" onClick={() => setStep(3)}>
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
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-all",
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
                    <span className="text-2xl" aria-hidden>
                      {method.icon}
                    </span>
                    <span className="font-medium text-brand-900">
                      {method.label}
                    </span>
                    {payment === method.id && (
                      <span className="ml-auto text-brand-600">✓</span>
                    )}
                  </label>
                ))}
              </div>

              {status === "error" && (
                <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  Napaka pri oddaji. Preverite podatke in poskusite znova.
                </p>
              )}

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Nazaj
                </Button>
                <Button
                  fullWidth
                  size="lg"
                  disabled={status === "loading"}
                  onClick={() => void handleSubmit()}
                >
                  {status === "loading"
                    ? "Obdelujem naročilo..."
                    : `Plačaj ${formatPrice(cart.total)}`}
                </Button>
              </div>

              <p className="text-center text-xs text-brand-400">
                🔒 Varno šifrirano plačilo prek WooCommerce
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Order summary */}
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
              <dd>{formatPrice(cart.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-brand-500">
              <dt>Dostava</dt>
              <dd className="text-brand-600">Brezplačno</dd>
            </div>
            <div className="flex justify-between border-t border-brand-100 pt-3 font-display text-lg font-bold text-brand-900">
              <dt>Skupaj</dt>
              <dd>{formatPrice(cart.total)}</dd>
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
