import { cn } from "@/lib/utils/cn";

type PaymentMethodsBarProps = {
  className?: string;
  /** dark = footer on midnight; light = cart/checkout */
  variant?: "light" | "dark";
  showLabel?: boolean;
  align?: "start" | "center";
};

const methods = [
  { id: "visa", label: "Visa" },
  { id: "mastercard", label: "Mastercard" },
  { id: "paypal", label: "PayPal" },
  { id: "cod", label: "Plačilo po povzetju" },
] as const;

export function PaymentMethodsBar({
  className,
  variant = "light",
  showLabel = true,
  align = "start",
}: PaymentMethodsBarProps) {
  const dark = variant === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-2.5",
        align === "center" && "items-center",
        className,
      )}
    >
      {showLabel && (
        <p
          className={cn(
            "text-[11px] font-semibold uppercase tracking-wider",
            dark ? "text-white/40" : "text-[var(--color-text-secondary)]",
          )}
        >
          Varna plačila
        </p>
      )}
      <ul
        className={cn(
          "flex flex-wrap items-center gap-2",
          align === "center" && "justify-center",
        )}
        aria-label="Načini plačila"
      >
        {methods.map((method) => (
          <li key={method.id}>
            <span
              className={cn(
                "inline-flex h-9 items-center justify-center rounded-lg border px-2.5",
                dark
                  ? "border-white/15 bg-white/5"
                  : "border-[var(--color-border)] bg-white",
              )}
              title={method.label}
            >
              <PaymentMark id={method.id} />
              <span className="sr-only">{method.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PaymentMark({ id }: { id: (typeof methods)[number]["id"] }) {
  if (id === "visa") {
    return (
      <svg width="38" height="14" viewBox="0 0 38 14" aria-hidden>
        <text
          x="0"
          y="12"
          fill="#1A1F71"
          fontFamily="Arial, sans-serif"
          fontSize="13"
          fontWeight="700"
          letterSpacing="0.5"
        >
          VISA
        </text>
      </svg>
    );
  }
  if (id === "mastercard") {
    return (
      <svg width="32" height="20" viewBox="0 0 32 20" aria-hidden>
        <circle cx="12" cy="10" r="7" fill="#EB001B" />
        <circle cx="20" cy="10" r="7" fill="#F79E1B" />
        <path
          d="M16 4.8a7 7 0 0 1 0 10.4 7 7 0 0 1 0-10.4z"
          fill="#FF5F00"
        />
      </svg>
    );
  }
  if (id === "paypal") {
    return (
      <svg width="52" height="14" viewBox="0 0 52 14" aria-hidden>
        <text
          x="0"
          y="11.5"
          fill="#003087"
          fontFamily="Arial, sans-serif"
          fontSize="11"
          fontWeight="700"
        >
          Pay
        </text>
        <text
          x="22"
          y="11.5"
          fill="#009CDE"
          fontFamily="Arial, sans-serif"
          fontSize="11"
          fontWeight="700"
        >
          Pal
        </text>
      </svg>
    );
  }
  return (
    <svg width="36" height="16" viewBox="0 0 36 16" aria-hidden>
      <rect x="0.5" y="0.5" width="35" height="15" rx="2.5" fill="#3D6B5C" />
      <text
        x="18"
        y="11.5"
        textAnchor="middle"
        fill="white"
        fontFamily="Arial, sans-serif"
        fontSize="8"
        fontWeight="700"
      >
        COD
      </text>
    </svg>
  );
}
