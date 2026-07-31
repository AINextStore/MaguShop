import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartProvider } from "@/components/cart/cart-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NewsletterCapture } from "@/components/marketing/newsletter-capture";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const firaSans = Fira_Sans({
  variable: "--font-fira-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = organizationJsonLd();
  const siteSchema = websiteJsonLd();

  return (
    <html
      lang="sl"
      className={`${firaSans.variable} h-full scroll-smooth overflow-x-hidden`}
    >
      <head>
        <JsonLd data={orgSchema} />
        <JsonLd data={siteSchema} />
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden antialiased">
        <CartProvider>
          <Header />
          <main className="min-w-0 flex-1">{children}</main>
          <NewsletterCapture />
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
