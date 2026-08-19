import { siteConfig } from "@/config/site";
import type { ProductFactSheet } from "@/config/product-facts";
import type { Product } from "@/lib/woocommerce/types";

export type SchemaReview = {
  name: string;
  rating: number;
  text: string;
  datePublished?: string;
};

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function absoluteUrl(path: string) {
  const base = siteConfig.url.replace(/\/$/, "");
  const cleaned = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleaned}`;
}

export function productJsonLd(
  product: Product,
  options?: {
    reviews?: SchemaReview[];
    facts?: ProductFactSheet | null;
    displayName?: string;
  },
) {
  const name = options?.displayName ?? product.name;
  const description = stripHtml(
    product.shortDescription || product.description || "",
  );
  const reviews = options?.reviews ?? [];
  const facts = options?.facts;

  const additionalProperty = facts
    ? [
        {
          "@type": "PropertyValue",
          name: "Materiali",
          value: facts.materials,
        },
        {
          "@type": "PropertyValue",
          name: "Kako uporabljati",
          value: facts.howToUse,
        },
        {
          "@type": "PropertyValue",
          name: "Pričakovan čas do olajšanja",
          value: facts.timeToRelief,
        },
        {
          "@type": "PropertyValue",
          name: "Velikost / prileganje",
          value: facts.sizeFit,
        },
        ...(facts.intendedUse
          ? [
              {
                "@type": "PropertyValue" as const,
                name: "Namen uporabe",
                value: facts.intendedUse,
              },
            ]
          : []),
      ]
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: product.images.map((i) => i.src).filter(Boolean),
    sku: product.sku || undefined,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: product.categories[0]?.name,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}/`),
      priceCurrency: siteConfig.currency,
      price: product.price.toFixed(2),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: siteConfig.company.name,
      },
    },
    ...(product.ratingCount > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.averageRating.toFixed(1),
        reviewCount: product.ratingCount,
        bestRating: "5",
        worstRating: "1",
      },
    }),
    ...(reviews.length > 0 && {
      review: reviews.map((review) => ({
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: review.rating,
          bestRating: "5",
          worstRating: "1",
        },
        author: {
          "@type": "Person",
          name: review.name,
        },
        reviewBody: review.text,
        ...(review.datePublished && {
          datePublished: review.datePublished,
        }),
      })),
    }),
    ...(additionalProperty && { additionalProperty }),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.company.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneHref.replace("tel:", ""),
    taxID: siteConfig.company.taxId,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sovretova ulica 5",
      addressLocality: "Ljubljana – Črnuče",
      postalCode: "1231",
      addressCountry: "SI",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phoneHref.replace("tel:", ""),
      availableLanguage: ["Slovenian", "English"],
      areaServed: "EU",
    },
    sameAs: [siteConfig.social.facebook].filter(Boolean),
    logo: absoluteUrl("/brand/magu-logo.png"),
    image: absoluteUrl("/brand/magu-icon.png"),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "sl-SI",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url.replace(/\/$/, "")}/brand/magu-logo.png`,
      },
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqJsonLd(
  items: Array<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function reviewJsonLd(params: {
  itemName: string;
  itemUrl: string;
  reviews: SchemaReview[];
  aggregateRating?: { ratingValue: number; reviewCount: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: params.itemName,
    url: params.itemUrl,
    ...(params.aggregateRating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: params.aggregateRating.ratingValue.toFixed(1),
        reviewCount: params.aggregateRating.reviewCount,
        bestRating: "5",
        worstRating: "1",
      },
    }),
    review: params.reviews.map((review) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: "5",
        worstRating: "1",
      },
      author: { "@type": "Person", name: review.name },
      reviewBody: review.text,
      ...(review.datePublished && { datePublished: review.datePublished }),
    })),
  };
}

export function articleJsonLd(params: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: absoluteUrl(params.path),
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    inLanguage: "sl-SI",
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(params.image && { image: [params.image] }),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(params.path),
    },
  };
}
