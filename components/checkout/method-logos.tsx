import { cn } from "@/lib/utils/cn";

interface LogoProps {
  className?: string;
}

export function PaymentLogo({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const key = id.toLowerCase();

  if (key.includes("paypal") || key.includes("ppcp")) {
    return <PayPalLogo className={className} />;
  }
  if (key === "cod" || key.includes("cash")) return <CodLogo className={className} />;
  if (key.includes("stripe") || key.includes("card") || key.includes("woocommerce_payments")) {
    return <CardLogo className={className} />;
  }
  if (key === "bacs") return <BankLogo className={className} />;

  return <CardLogo className={className} />;
}

export function ShippingLogo({
  id,
  name,
  className,
}: {
  id?: string;
  name?: string;
  className?: string;
}) {
  const key = `${id ?? ""} ${name ?? ""}`.toLowerCase();

  if (key.includes("gls")) return <GlsLogo className={className} />;
  if (
    key.includes("pošt") ||
    key.includes("post") ||
    key.includes("posta") ||
    key.includes("slovenij")
  ) {
    return <PostaLogo className={className} />;
  }
  if (key.includes("dhl")) return <GenericShippingLogo label="DHL" className={className} />;
  if (key.includes("ups")) return <GenericShippingLogo label="UPS" className={className} />;

  return <GenericShippingLogo className={className} />;
}

function LogoShell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border)] bg-white",
        className,
      )}
      aria-hidden
    >
      {children}
    </span>
  );
}

function PayPalLogo({ className }: LogoProps) {
  return (
    <LogoShell className={className}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M7.5 20.5 9 4.5h5.2c2.9 0 4.9 1.5 4.5 4.2-.4 3.1-2.7 4.8-5.7 4.8H10.5l-.8 7z"
          fill="#003087"
        />
        <path
          d="M9.2 15.2 10 8.2h4.1c1.8 0 3 .8 2.8 2.5-.3 2-1.8 3.1-3.8 3.1H10.7l-.5 1.4z"
          fill="#009CDE"
        />
        <path
          d="M8.2 21.5 9.5 12h2.2l-.6 4.8c-.1.5-.5.8-1 .8H8.2z"
          fill="#012169"
          opacity="0.35"
        />
      </svg>
    </LogoShell>
  );
}

function CardLogo({ className }: LogoProps) {
  return (
    <LogoShell className={className}>
      <svg width="28" height="20" viewBox="0 0 32 22" fill="none">
        <rect x="1" y="1" width="30" height="20" rx="3" fill="#1A1F71" />
        <rect x="1" y="5" width="30" height="4" fill="#F7B600" />
        <rect x="4" y="13" width="8" height="2" rx="1" fill="white" opacity="0.9" />
        <rect x="4" y="16.5" width="5" height="1.5" rx="0.75" fill="white" opacity="0.55" />
        <circle cx="23" cy="15.5" r="2.6" fill="#EB001B" />
        <circle cx="26.5" cy="15.5" r="2.6" fill="#F79E1B" opacity="0.9" />
      </svg>
    </LogoShell>
  );
}

function CodLogo({ className }: LogoProps) {
  return (
    <LogoShell className={className}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="20" height="12" rx="2" stroke="#3D6B5C" strokeWidth="1.75" />
        <circle cx="12" cy="12" r="3" stroke="#3D6B5C" strokeWidth="1.75" />
        <path d="M6 9h1.5M16.5 15H18" stroke="#3D6B5C" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    </LogoShell>
  );
}

function BankLogo({ className }: LogoProps) {
  return (
    <LogoShell className={className}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 10h18L12 4 3 10z" stroke="#111" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 18h18" stroke="#111" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    </LogoShell>
  );
}

function PostaLogo({ className }: LogoProps) {
  return (
    <LogoShell className={className}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#C8102E" strokeWidth="1.75" />
        <path d="M3 8l9 6 9-6" stroke="#C8102E" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </LogoShell>
  );
}

function GlsLogo({ className }: LogoProps) {
  return (
    <LogoShell className={className}>
      <svg width="28" height="16" viewBox="0 0 48 24" fill="none">
        <rect width="48" height="24" rx="3" fill="#001E50" />
        <text
          x="24"
          y="16"
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="700"
          fontFamily="Arial, sans-serif"
        >
          GLS
        </text>
      </svg>
    </LogoShell>
  );
}

function GenericShippingLogo({
  label,
  className,
}: LogoProps & { label?: string }) {
  return (
    <LogoShell className={className}>
      {label ? (
        <span className="px-1 text-[10px] font-bold tracking-wide text-[var(--color-text-primary)]">
          {label}
        </span>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 7h11v8H3V7z"
            stroke="#3D6B5C"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M14 10h4l3 3v2h-7v-5z"
            stroke="#3D6B5C"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="17" r="1.75" stroke="#3D6B5C" strokeWidth="1.5" />
          <circle cx="18" cy="17" r="1.75" stroke="#3D6B5C" strokeWidth="1.5" />
        </svg>
      )}
    </LogoShell>
  );
}
