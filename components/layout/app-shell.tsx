"use client";

import { usePathname } from "next/navigation";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NewsletterCapture } from "@/components/marketing/newsletter-capture";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname?.startsWith("/landing");

  return (
    <>
      {!isLanding && <Header />}
      <main className="min-w-0 flex-1">{children}</main>
      {!isLanding && <NewsletterCapture />}
      {!isLanding && <Footer />}
      {!isLanding && <CartDrawer />}
    </>
  );
}
