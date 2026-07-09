"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils/cn";
import { MobileNav } from "./mobile-nav";
import { TopBar } from "./top-bar";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname === href.replace(/\/$/, "");
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cart, openCart } = useCart();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="sticky top-0 z-50">
      <TopBar />
      <header
        className={cn(
          "border-b transition-all duration-500",
          scrolled
            ? "border-stone-200/70 bg-surface/85 shadow-[0_4px_28px_color-mix(in_srgb,var(--brand-950)_8%,transparent)] backdrop-blur-xl"
            : "border-transparent bg-surface/90 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-950 font-display text-sm font-bold text-white shadow-lg shadow-brand-950/30 transition-transform duration-300 group-hover:scale-[1.02]">
              M
              <span className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </span>
            <div className="leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-brand-900">
                {siteConfig.name}
              </span>
              <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-copper-500 sm:block">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex lg:gap-2"
            aria-label="Glavna navigacija"
          >
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-[0.95rem] font-bold tracking-tight transition-colors lg:px-5 lg:text-base",
                    active
                      ? "text-brand-900"
                      : "text-brand-500 hover:text-brand-800",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-copper-400 via-accent to-brand-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-brand-100 bg-white text-brand-700 shadow-sm transition-all hover:border-brand-200 hover:shadow-md"
              aria-label={`Košarica, ${cart.itemCount} izdelkov`}
            >
              <CartIcon />
              {cart.itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-700 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {cart.itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-transparent text-brand-700 transition-colors hover:border-brand-100 hover:bg-white md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Odpri meni"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>
    </div>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6h15l-1.5 9H8L6 6ZM6 6 5 3H2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="19.5" r="1.2" fill="currentColor" />
      <circle cx="17.5" cy="19.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
