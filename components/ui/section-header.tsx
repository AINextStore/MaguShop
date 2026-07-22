import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  className,
  dark,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      {label && (
        <p
          className={cn(
            "section-label",
            dark ? "text-white/60" : "text-[var(--color-accent)]",
          )}
        >
          {label}
        </p>
      )}
      <h2
        className={cn(
          "section-title",
          label && "mt-3",
          dark ? "text-white" : "text-[var(--color-text-primary)]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base font-normal leading-[1.6]",
            dark ? "text-white/70" : "text-[var(--color-text-secondary)]",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
