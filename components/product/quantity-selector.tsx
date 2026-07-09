"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: QuantitySelectorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-brand-200",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-10 w-10 rounded-full"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Zmanjšaj količino"
      >
        −
      </Button>
      <span className="min-w-[2rem] text-center font-medium" aria-live="polite">
        {value}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-10 w-10 rounded-full"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Povečaj količino"
      >
        +
      </Button>
    </div>
  );
}
