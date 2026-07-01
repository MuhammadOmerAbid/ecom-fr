// Shared frontend types for data returned by the ecom-br API (see that repo's
// prisma/schema.prisma for the source of truth). Numeric fields that come from
// Prisma `Decimal` columns (price, compareAtPrice, total, etc.) are typed as
// `number | string` because they serialize as strings over JSON — callers use
// `Number(...)` when doing arithmetic with them.

// `[key: string]: unknown` on the larger shapes is a deliberate safety valve:
// both the real API (Decimal/Date serialization) and the lib/demo-*.ts fixtures
// attach a few extra fields here and there, and we'd rather stay permissive
// than have TypeScript's excess-property checks fight already-working fixture
// data over fields this file doesn't explicitly enumerate.

export type Role = 'CUSTOMER' | 'STAFF' | 'ADMIN';

export interface ProductImage {
  id: string;
  url: string;
  productId?: string;
  publicId?: string;
  altText?: string | null;
  isPrimary: boolean;
  order: number;
  [key: string]: unknown;
}

export interface InventoryRecord {
  id?: string;
  variantId?: string;
  quantity: number;
  reorderPoint: number;
  reorderQty?: number;
  [key: string]: unknown;
}

export interface ProductVariant {
  id: string;
  productId?: string;
  sku: string;
  color?: string | null;
  size?: string | null;
  material?: string | null;
  price: number | string;
  compareAtPrice?: number | string | null;
  inventory?: InventoryRecord | null;
  [key: string]: unknown;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string | null;
  imageUrl?: string | null;
  children?: Category[];
  [key: string]: unknown;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  categoryId?: string;
  isActive: boolean;
  isArchived?: boolean;
  tags?: string[];
  category?: Category | null;
  images: ProductImage[];
  variants: ProductVariant[];
  createdAt?: string | Date;
  updatedAt?: string | Date;
  [key: string]: unknown;
}

export interface User {
  id: string;
  name?: string | null;
  email: string;
  role: 'CUSTOMER' | 'STAFF' | 'ADMIN';
  image?: string | null;
  createdAt?: string | Date;
  [key: string]: unknown;
}

export interface Address {
  id: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
  [key: string]: unknown;
}

export interface OrderItem {
  id: string;
  orderId?: string;
  variantId: string;
  quantity: number;
  unitPrice: number | string;
  variant: {
    id?: string;
    sku: string;
    color?: string | null;
    size?: string | null;
    material?: string | null;
    price?: number | string;
    compareAtPrice?: number | string | null;
    productId?: string;
    product: {
      name: string;
      slug?: string;
      images?: ProductImage[];
    };
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';

export interface Order {
  id: string;
  userId?: string | null;
  guestEmail?: string | null;
  status: OrderStatus;
  subtotal?: number | string;
  shippingCost?: number | string;
  total: number | string;
  stripePaymentId?: string | null;
  discountCode?: string | null;
  discountAmount?: number | string | null;
  trackingNumber?: string | null;
  carrier?: string | null;
  items: OrderItem[];
  shippingAddress?: Address;
  user?: { id?: string; name?: string | null; email: string } | null;
  createdAt: string | Date;
  updatedAt?: string | Date;
  [key: string]: unknown;
}

export interface Discount {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number | string;
  minOrderValue?: number | string | null;
  usageLimit?: number | null;
  usageCount: number;
  expiresAt?: string | null;
  isActive: boolean;
  [key: string]: unknown;
}
