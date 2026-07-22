import { cn } from "@/lib/utils/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
}

export function Card({ children, className, padding = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[18px] border-[0.5px] border-[var(--color-border)] bg-[var(--color-background)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
        padding && "p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}
