import type { ShippingMethodId } from "@/config/shipping";

export interface WCImage {
  id: number;
  src: string;
  alt: string;
  name: string;
  width?: number;
  height?: number;
}

export interface WCCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  image: WCImage | null;
  parent: number;
}

export interface WCReview {
  id: number;
  reviewer: string;
  review: string;
  rating: number;
  date_created: string;
}

export interface WCProduct {
  id: number;
  name: string;
  slug: string;
  status?: "draft" | "pending" | "private" | "publish";
  permalink: string;
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  average_rating: string;
  rating_count: number;
  images: WCImage[];
  categories: Array<{ id: number; name: string; slug: string }>;
  stock_status: "instock" | "outofstock" | "onbackorder";
  manage_stock?: boolean;
  stock_quantity?: number | null;
  meta_data?: Array<{ key: string; value: unknown }>;
}

export interface CartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  slug: string;
  price: number;
  regularPrice: number;
  image: string;
  lineTotal: number;
}

export interface CartCoupon {
  code: string;
  discountType: "percent" | "fixed_cart" | "fixed_product";
  /** Percent points, or a fixed amount in euros. */
  amount: number;
  productIds: number[];
  excludedProductIds: number[];
  excludeSaleItems: boolean;
  minimumAmount: number;
  maximumAmount: number;
  freeShipping: boolean;
}

export interface Cart {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  /** Amount taken off the subtotal by the applied coupon. */
  discount?: number;
  coupon?: CartCoupon | null;
  shippingTotal: number;
  total: number;
  currency: string;
}

export interface StoreCartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  slug: string;
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
    currency_code: string;
  };
  images: Array<{ src: string; alt: string }>;
  totals: {
    line_total: string;
  };
}

export interface StoreCart {
  items: StoreCartItem[];
  items_count: number;
  totals: {
    total_items: string;
    total_items_tax?: string;
    total_fees?: string;
    total_fees_tax?: string;
    total_shipping: string | null;
    total_shipping_tax?: string;
    total_price: string;
    total_tax?: string;
    currency_code: string;
    currency_minor_unit?: number;
  };
  shipping_rates?: Array<{
    package_id: number;
    name: string;
    destination: Record<string, string>;
    items: Array<{ key: string; name: string; quantity: number }>;
    shipping_rates: Array<{
      rate_id: string;
      name: string;
      description: string;
      delivery_time: string;
      price: string;
      taxes: string;
      instance_id: number;
      method_id: string;
      meta_data: Array<{ key: string; value: string }>;
      selected: boolean;
      currency_code: string;
    }>;
  }>;
  payment_methods?: string[];
  shipping_address?: {
    address_1?: string;
    city?: string;
    postcode?: string;
    country?: string;
  };
}

/** Totals taken from WooCommerce Store API cart — never computed locally. */
export interface StoreCheckoutTotals {
  subtotal: number;
  shipping: number;
  fees: number;
  total: number;
  currency: string;
}

export interface StoreCheckoutResponse {
  order_id: number;
  status: string;
  order_key?: string;
  payment_result?: {
    payment_status: string;
    redirect_url?: string;
    payment_details?: Array<{ key: string; value: string }>;
  };
}

export interface ShippingRateOption {
  rateId: string;
  packageId: number;
  name: string;
  description: string;
  price: number;
  currency: string;
}

export interface PaymentMethodOption {
  id: string;
  label: string;
  description: string;
  icon: string;
  surcharge: number;
}

export interface CheckoutRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  city: string;
  shippingMethod?: ShippingMethodId;
  shippingRateId?: string;
  payment: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  sku: string;
  price: number;
  regularPrice: number;
  salePrice: number;
  onSale: boolean;
  averageRating: number;
  ratingCount: number;
  images: WCImage[];
  categories: Array<{ id: number; name: string; slug: string }>;
  inStock: boolean;
  /** Present only when WooCommerce manages stock for this product. */
  stockQuantity: number | null;
  benefits?: string[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  image: WCImage | null;
}
