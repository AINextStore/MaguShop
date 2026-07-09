"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerNav, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils/cn";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const { cart, openCart } = useCart();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[55] bg-brand-900/50 backdrop-blur-sm transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none invisible opacity-0",
        )}
        onClick={onClose}
        aria-hidden={!open}
      />
      <nav
        className={cn(
          "fixed right-0 top-0 z-[56] flex h-full w-[min(100vw,320px)] flex-col bg-white/98 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden",
          open ? "visible translate-x-0" : "invisible translate-x-full",
        )}
        aria-label="Mobilna navigacija"
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="flex items-center justify-between border-b border-brand-100 px-5 py-4">
          <span className="font-display font-bold text-brand-900">
            {siteConfig.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"
            aria-label="Zapri meni"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-400">
            Navigacija
          </p>
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-xl px-4 py-3.5 text-lg font-bold tracking-tight transition-colors",
                    pathname === item.href || pathname === item.href.slice(0, -1)
                      ? "bg-brand-50 text-brand-900"
                      : "text-brand-700 hover:bg-brand-50 hover:text-brand-900",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-widest text-brand-400">
            Pravne informacije
          </p>
          <ul className="space-y-1">
            {footerNav.legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-xl px-4 py-2.5 text-sm text-brand-500 hover:bg-brand-50 hover:text-brand-800"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-brand-100 p-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              openCart();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-800 px-4 py-3.5 font-semibold text-white shadow-lg shadow-brand-950/20"
          >
            Košarica
            {cart.itemCount > 0 && (
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                {cart.itemCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
