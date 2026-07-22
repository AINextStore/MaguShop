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
          "border-b bg-[var(--color-background)] transition-shadow duration-300",
          scrolled
            ? "border-[var(--color-border)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            : "border-[var(--color-border)]",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent)] text-sm font-bold text-white">
              M
            </span>
            <div className="leading-none">
              <span className="text-lg font-bold tracking-[-0.01em] text-[var(--color-text-primary)]">
                {siteConfig.name}
              </span>
              <span className="mt-1 hidden text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)] sm:block">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Glavna navigacija"
          >
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-semibold tracking-[0.06em] transition-colors",
                    active
                      ? "text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-primary)]/80 hover:text-[var(--color-text-primary)]",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-[var(--color-accent)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)]"
              aria-label={`Košarica, ${cart.itemCount} izdelkov`}
            >
              <CartIcon />
              {cart.itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-[20px] bg-[var(--color-accent)] px-1 text-[10px] font-bold text-white">
                  {cart.itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-background-subtle)] md:hidden"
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
