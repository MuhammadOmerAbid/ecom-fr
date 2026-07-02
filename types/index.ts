export type Role = 'CUSTOMER' | 'STAFF' | 'ADMIN';
export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
export type DiscountType = 'PERCENTAGE' | 'FIXED';
export type AuditSource = 'ORDER' | 'MANUAL' | 'CSV_IMPORT';

export interface User {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
  imageUrl?: string | null;
  children?: Category[];
}

export interface ProductImage {
  id: string;
  url: string;
  isPrimary: boolean;
  order: number;
  altText?: string;
  productId?: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  color: string | null;
  size: string | null;
  material: string | null;
  price: number;
  compareAtPrice: number | null;
  inventory?: InventoryRecord;
  productId?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  category: Category;
  isActive: boolean;
  isArchived: boolean;
  tags: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface InventoryRecord {
  id: string;
  variantId: string;
  quantity: number;
  reorderPoint: number;
  reorderQty: number;
}

export interface InventoryAudit {
  id: string;
  variantId: string;
  userId: string;
  changeAmount: number;
  resultingBalance: number;
  reason: string;
  source: AuditSource;
  createdAt: string;
}

export interface Address {
  id: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface OrderItem {
  id: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
  variant: ProductVariant & { product: Pick<Product, 'name' | 'slug' | 'images'> };
}

export interface Order {
  id: string;
  userId: string | null;
  guestEmail: string | null;
  status: OrderStatus;
  total: number;
  stripePaymentId: string | null;
  shippingAddress: Address;
  trackingNumber: string | null;
  carrier: string | null;
  discountCode: string | null;
  discountAmount: number | null;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: string;
  variantId: string;
  quantity: number;
  variant: ProductVariant & { product: Pick<Product, 'id' | 'name' | 'slug' | 'images'> };
}

export interface Cart {
  id: string;
  items: CartItem[];
}

export interface Discount {
  id: string;
  code: string;
  type: DiscountType;
  value: number;
  minOrderValue: number | null;
  usageLimit: number | null;
  usageCount: number;
  expiresAt: string | null;
  isActive: boolean;
  categories: string[];
}

export interface WishlistItem {
  id: string;
  variantId: string;
  variant: ProductVariant & { product: Pick<Product, 'id' | 'name' | 'slug' | 'images'> };
}

// API response wrappers
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiError {
  error: string;
  details?: Record<string, string[]>;
}

// Extend NextAuth session types
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: Role;
    };
  }
}
