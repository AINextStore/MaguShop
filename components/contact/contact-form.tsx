"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

const subjects = [
  "Vprašanje o izdelku",
  "Naročilo in dostava",
  "Reklamacija / vračilo",
  "Splošno vprašanje",
];

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  function update(field: string, value: string) {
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
      if (name) update("name", name);
      if (email) update("email", email);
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
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          // Hidden trap field; people leave it empty.
          website:
            (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)
              ?.value ?? "",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", subject: subjects[0], message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card-premium animate-scale-in rounded-3xl p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-3xl">
          ✓
        </div>
        <h3 className="font-display mt-4 text-xl font-bold text-brand-900">
          Sporočilo poslano!
        </h3>
        <p className="mt-2 text-brand-500">
          Odgovorili vam bomo v najkrajšem možnem času, običajno v 24 urah.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => setStatus("idle")}>
          Pošlji novo sporočilo
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      name="contact"
      autoComplete="on"
      onSubmit={(e) => void handleSubmit(e)}
      className="card-premium relative space-y-5 rounded-3xl p-6 md:p-8"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="pointer-events-none absolute h-px w-px opacity-0"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Ime in priimek"
          name="name"
          autoComplete="name"
          placeholder="Vpišite ime in priimek"
          value={form.name}
          onChange={(v) => update("name", v)}
          required
        />
        <Field
          label="E-pošta"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Vpišite e-pošto"
          value={form.email}
          onChange={(v) => update("email", v)}
          required
        />
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-brand-700">Zadeva</span>
        <select
          value={form.subject}
          onChange={(e) => update("subject", e.target.value)}
          className="w-full rounded-xl border border-brand-200/80 bg-white px-4 py-3.5 text-brand-900 outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
        >
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <Field
        label="Sporočilo"
        name="message"
        placeholder="Vpišite sporočilo"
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
        {status === "loading" ? "Pošiljam..." : "Pošlji sporočilo"}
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
