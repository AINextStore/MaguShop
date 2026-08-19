import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const LOGO_SRC = "/brand/magu-logo.png";
const MARK_SRC = "/brand/magu-icon.png";

interface MaguLogoProps {
  href?: string | null;
  /** Wordmark on light surfaces; mark + light type on dark surfaces. */
  variant?: "full" | "mark" | "on-dark";
  className?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function MaguLogo({
  href = "/",
  variant = "full",
  className,
  priority = false,
  onClick,
}: MaguLogoProps) {
  const mark = (
    <Image
      src={MARK_SRC}
      alt=""
      width={256}
      height={256}
      className={cn(
        "h-9 w-9 rounded-lg object-cover",
        variant === "on-dark" && "ring-1 ring-white/15",
      )}
      priority={priority}
    />
  );

  const content =
    variant === "full" ? (
      <Image
        src={LOGO_SRC}
        alt="Magu"
        width={940}
        height={230}
        className="h-8 w-auto md:h-9"
        priority={priority}
      />
    ) : variant === "on-dark" ? (
      <span className="inline-flex items-center gap-2.5">
        {mark}
        <span className="text-lg font-bold lowercase tracking-[-0.02em] text-current">
          magu
        </span>
      </span>
    ) : (
      mark
    );

  const wrapped =
    href === null ? (
      <span className={cn("inline-flex items-center", className)}>{content}</span>
    ) : (
      <Link
        href={href}
        onClick={onClick}
        className={cn("inline-flex items-center", className)}
        aria-label="Magu Shop – na začetno stran"
      >
        {content}
      </Link>
    );

  return wrapped;
}
