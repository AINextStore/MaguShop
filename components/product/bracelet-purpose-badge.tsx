import { getBraceletWhyLabel } from "@/config/bracelets";
import { cn } from "@/lib/utils/cn";

interface BraceletPurposeBadgeProps {
  slug: string;
  name: string;
  className?: string;
}

/** High-contrast purpose strip — sits on the product photo so the use-case is immediate. */
export function BraceletPurposeBadge({
  slug,
  name,
  className,
}: BraceletPurposeBadgeProps) {
  const label = getBraceletWhyLabel(slug, name);

  return (
    <span
      className={cn(
        "absolute inset-x-0 bottom-0 z-10 bg-[var(--color-accent)] px-3 py-2.5 text-center text-[13px] font-bold leading-none tracking-[0.06em] text-white sm:text-sm",
        className,
      )}
    >
      {label}
    </span>
  );
}
