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
  default: "bg-[var(--color-background)]",
  muted: "bg-[var(--color-background-subtle)]",
  cream: "bg-[var(--color-background-subtle)]",
  warm: "bg-[var(--color-background-subtle)]",
  sage: "bg-[var(--color-background-subtle)]",
  brand: "bg-[var(--color-text-primary)] text-white",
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
      className={cn("py-12 md:py-16", variants[variant], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
