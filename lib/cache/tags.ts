export const cacheTags = {
  products: "products",
  product: (slug: string) => `product:${slug}`,
  categories: "categories",
  category: (slug: string) => `category:${slug}`,
} as const;

export const revalidateTimes = {
  home: 300,
  product: 120,
  category: 120,
  shop: 60,
  static: false as const,
} as const;
