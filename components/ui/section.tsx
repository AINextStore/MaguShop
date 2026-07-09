import { cn } from "@/lib/utils/cn";
import { Container } from "./container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  variant?: "default" | "muted" | "brand" | "cream" | "warm" | "sage";
}

const variants = {
  default: "bg-surface",
  muted:
    "bg-gradient-to-b from-sage-50/90 via-surface to-stone-100/50",
  cream:
    "bg-gradient-to-br from-stone-100/70 via-background to-copper-50/35",
  warm:
    "bg-gradient-to-br from-copper-50/60 via-rose-soft/30 to-surface",
  sage:
    "bg-gradient-to-br from-sage-50 via-brand-50/40 to-surface",
  brand:
    "bg-gradient-to-br from-brand-950 via-brand-900 to-midnight text-white",
};

export function Section({
  children,
  className,
  containerClassName,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-20 md:py-28", variants[variant], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
