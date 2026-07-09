export const cacheTags = {
  products: "products",
  product: (slug: string) => `product:${slug}`,
  categories: "categories",
  category: (slug: string) => `category:${slug}`,
} as const;

export const revalidateTimes = {
  home: 3600,
  product: 1800,
  category: 3600,
  shop: 1800,
  static: false as const,
} as const;
