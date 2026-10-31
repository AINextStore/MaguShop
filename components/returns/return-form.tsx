"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

const kinds = ["Vračilo kupnine", "Menjava izdelka", "Reklamacija"] as const;

type Kind = (typeof kinds)[number];

type FormState = {
  name: string;
  email: string;
  phone: string;
  orderNumber: string;
  product: string;
  kind: Kind;
  iban: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  orderNumber: "",
  product: "",
  kind: kinds[0],
  iban: "",
  message: "",
};

export function ReturnForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState<FormState>(emptyForm);

  function update<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  useEffect(() => {
    const node = formRef.current;
    if (!node) return;

    const pullAutofill = () => {
      const read = (fieldName: string) => {
        const el = node.elements.namedItem(fieldName);
        return el instanceof HTMLInputElement ? el.value.trim() : "";
      };
      const name = read("name");
      const email = read("email");
      const phone = read("phone");
      if (name) update("name", name);
      if (email) update("email", email);
      if (phone) update("phone", phone);
    };

    pullAutofill();
    const soon = window.setTimeout(pullAutofill, 300);
    const later = window.setTimeout(pullAutofill, 1200);
    return () => {
      window.clearTimeout(soon);
      window.clearTimeout(later);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    const lines = [
      `Vrsta: ${form.kind}`,
      `Telefon: ${form.phone.trim()}`,
      `Številka naročila: ${form.orderNumber.trim()}`,
      `Izdelek: ${form.product.trim()}`,
    ];
    if (form.iban.trim()) lines.push(`IBAN: ${form.iban.trim()}`);
    lines.push("", form.message.trim());

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `${form.kind} – naročilo ${form.orderNumber.trim()}`,
          message: lines.join("\n"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm(emptyForm);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card-premium animate-scale-in rounded-3xl p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-3xl text-[var(--color-text-primary)]">
          ✓
        </div>
        <h3 className="font-display mt-4 text-xl font-bold text-[var(--color-text-primary)]">
          Zahtevek je poslan
        </h3>
        <p className="mt-2 text-[var(--color-text-secondary)]">
          Odgovorili vam bomo v najkrajšem možnem času, običajno v 24 urah.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => setStatus("idle")}>
          Pošlji nov zahtevek
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      name="returns"
      autoComplete="on"
      onSubmit={(e) => void handleSubmit(e)}
      className="card-premium space-y-5 rounded-3xl p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Ime in priimek"
          name="name"
          autoComplete="name"
          placeholder="Vpiši ime in priimek..."
          value={form.name}
          onChange={(v) => update("name", v)}
          required
        />
        <Field
          label="E-pošta"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Vpiši e-pošto..."
          value={form.email}
          onChange={(v) => update("email", v)}
          required
        />
        <Field
          label="Telefon"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Vpiši telefon..."
          value={form.phone}
          onChange={(v) => update("phone", v)}
          required
        />
        <Field
          label="Številka naročila"
          name="orderNumber"
          autoComplete="off"
          placeholder="Vpiši številko naročila..."
          value={form.orderNumber}
          onChange={(v) => update("orderNumber", v)}
          required
        />
      </div>

      <Field
        label="Izdelek"
        name="product"
        autoComplete="off"
        placeholder="Vpiši izdelek..."
        value={form.product}
        onChange={(v) => update("product", v)}
        required
      />

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-brand-700">Vrsta zahtevka</span>
        <select
          name="kind"
          value={form.kind}
          onChange={(e) => update("kind", e.target.value as Kind)}
          className="w-full rounded-xl border border-brand-200/80 bg-white px-4 py-3.5 text-brand-900 outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        >
          {kinds.map((kind) => (
            <option key={kind} value={kind}>
              {kind}
            </option>
          ))}
        </select>
      </label>

      <Field
        label="IBAN"
        name="iban"
        autoComplete="off"
        placeholder="Vpiši IBAN, če želite vračilo kupnine..."
        value={form.iban}
        onChange={(v) => update("iban", v)}
      />

      <Field
        label="Opis"
        name="message"
        autoComplete="off"
        placeholder="Opiši razlog za vračilo, menjavo ali reklamacijo..."
        value={form.message}
        onChange={(v) => update("message", v)}
        required
        multiline
      />

      {status === "error" && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          Napaka pri pošiljanju. Poskusite znova ali pišite na info@magushop.si.
        </p>
      )}

      <Button type="submit" size="lg" fullWidth disabled={status === "loading"}>
        {status === "loading" ? "Pošiljam..." : "Pošlji zahtevek"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
  required,
  multiline,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const className =
    "w-full rounded-xl border border-brand-200/80 bg-white px-4 py-3.5 text-brand-900 outline-none transition-all placeholder:text-[var(--color-text-secondary)]/55 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

  return (
    <label className={cn("block", multiline && "sm:col-span-2")}>
      <span className="mb-2 block text-sm font-medium text-brand-700">{label}</span>
      {multiline ? (
        <textarea
          name={name}
          value={value}
          required={required}
          rows={5}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          onInput={(e) => onChange(e.currentTarget.value)}
          className={className}
        />
      )}
    </label>
  );
}
