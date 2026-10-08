import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import { getCategories, getProducts } from "@/lib/woocommerce/products";
import { CartProvider } from "@/components/cart/cart-provider";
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getProducts();
  const categories = await getCategories(products);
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
          <AppShell
            shopCategories={categories.map((category) => ({
              name: category.name,
              slug: category.slug,
            }))}
          >
            {children}
          </AppShell>
        </CartProvider>
      </body>
    </html>
  );
}
