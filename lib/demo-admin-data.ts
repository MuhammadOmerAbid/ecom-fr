import type { Order, User } from '@/types';
import { DEMO_PRODUCTS } from './demo-products';

// ─── Inventory ────────────────────────────────────────────────────────────────

export interface AdminInventoryRecord {
  id: string;
  sku: string;
  quantity: number;
  reorderPoint: number;
  reorderQty: number;
  variant: { id: string; color?: string | null; size?: string | null; product: { name: string } };
}

export const DEMO_INVENTORY: AdminInventoryRecord[] = DEMO_PRODUCTS.flatMap((p) =>
  p.variants.map((v) => ({
    id: `inv-${v.id}`,
    sku: v.sku,
    quantity: v.inventory?.quantity ?? 0,
    reorderPoint: v.inventory?.reorderPoint ?? 5,
    reorderQty: v.inventory?.reorderQty ?? 20,
    variant: { id: v.id, color: v.color, size: v.size, product: { name: p.name } },
  }))
);

// ─── Orders ───────────────────────────────────────────────────────────────────

const ADDR = {
  id: 'addr-1', line1: '24 Gulberg III', line2: null,
  city: 'Lahore', state: 'Punjab', postalCode: '54660', country: 'PK', isDefault: true,
};

export const DEMO_ORDERS: Order[] = [
  {
    id: 'ord-demo-001',
    userId: 'usr-1',
    guestEmail: null,
    status: 'DELIVERED',
    total: 13800,
    stripePaymentId: 'pi_demo_001',
    shippingAddress: ADDR,
    trackingNumber: 'TCS-2024-00123',
    carrier: 'TCS',
    discountCode: null,
    discountAmount: null,
    items: [
      {
        id: 'oi-1', variantId: 'var-1', quantity: 2, unitPrice: 1800,
        variant: { id: 'var-1', sku: 'IVC-45', color: 'Ivory', size: '45cm', material: 'Velvet', price: 1800, compareAtPrice: 2400, productId: 'demo-1', product: { name: 'Ivory Velvet Cushion', slug: 'ivory-velvet-cushion', images: [{ id: 'img-1', url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-1' }] } },
      },
      {
        id: 'oi-2', variantId: 'var-4', quantity: 1, unitPrice: 8900,
        variant: { id: 'var-4', sku: 'RPL-45', color: 'Natural', size: '45cm', material: 'Rattan', price: 8900, compareAtPrice: 11000, productId: 'demo-4', product: { name: 'Rattan Pendant Light', slug: 'rattan-pendant-light', images: [{ id: 'img-4', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-4' }] } },
      },
    ],
    createdAt: '2026-06-10T08:30:00Z',
    updatedAt: '2026-06-12T14:00:00Z',
  },
  {
    id: 'ord-demo-002',
    userId: 'usr-2',
    guestEmail: null,
    status: 'SHIPPED',
    total: 9800,
    stripePaymentId: 'pi_demo_002',
    shippingAddress: ADDR,
    trackingNumber: 'LCS-2024-00456',
    carrier: 'Leopards',
    discountCode: 'DECOR10',
    discountAmount: 980,
    items: [
      {
        id: 'oi-3', variantId: 'var-7a', quantity: 1, unitPrice: 9800,
        variant: { id: 'var-7a', sku: 'LDC-QN', color: 'Stone', size: 'Queen', material: 'Linen', price: 9800, compareAtPrice: 12000, productId: 'demo-7', product: { name: 'Linen Duvet Cover', slug: 'linen-duvet-cover', images: [{ id: 'img-7', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-7' }] } },
      },
    ],
    createdAt: '2026-06-18T11:15:00Z',
    updatedAt: '2026-06-20T09:00:00Z',
  },
  {
    id: 'ord-demo-003',
    userId: null,
    guestEmail: 'guest@example.com',
    status: 'PROCESSING',
    total: 7400,
    stripePaymentId: 'pi_demo_003',
    shippingAddress: ADDR,
    trackingNumber: null,
    carrier: null,
    discountCode: null,
    discountAmount: null,
    items: [
      {
        id: 'oi-4', variantId: 'var-3', quantity: 1, unitPrice: 5800,
        variant: { id: 'var-3', sku: 'MTS-WH', color: 'White', size: 'Set of 2', material: 'Marble', price: 5800, compareAtPrice: null, productId: 'demo-3', product: { name: 'Marble Tray Set', slug: 'marble-tray-set', images: [{ id: 'img-3', url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-3' }] } },
      },
      {
        id: 'oi-5', variantId: 'var-6', quantity: 1, unitPrice: 1400,
        variant: { id: 'var-6', sku: 'CBV-SM', color: 'Sage', size: 'Small', material: 'Ceramic', price: 1400, compareAtPrice: 1800, productId: 'demo-6', product: { name: 'Ceramic Bud Vase', slug: 'ceramic-bud-vase', images: [{ id: 'img-6', url: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-6' }] } },
      },
    ],
    createdAt: '2026-06-25T16:00:00Z',
    updatedAt: '2026-06-25T16:00:00Z',
  },
  {
    id: 'ord-demo-004',
    userId: 'usr-3',
    guestEmail: null,
    status: 'PENDING',
    total: 4200,
    stripePaymentId: 'pi_demo_004',
    shippingAddress: ADDR,
    trackingNumber: null,
    carrier: null,
    discountCode: null,
    discountAmount: null,
    items: [
      {
        id: 'oi-6', variantId: 'var-5', quantity: 1, unitPrice: 4200,
        variant: { id: 'var-5', sku: 'EBR-KG', color: 'Cream', size: 'King', material: 'Cotton', price: 4200, compareAtPrice: null, productId: 'demo-5', product: { name: 'Embroidered Bed Runner', slug: 'embroidered-bed-runner', images: [{ id: 'img-5', url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-5' }] } },
      },
    ],
    createdAt: '2026-06-29T10:00:00Z',
    updatedAt: '2026-06-29T10:00:00Z',
  },
  {
    id: 'ord-demo-005',
    userId: 'usr-1',
    guestEmail: null,
    status: 'CANCELLED',
    total: 3200,
    stripePaymentId: null,
    shippingAddress: ADDR,
    trackingNumber: null,
    carrier: null,
    discountCode: null,
    discountAmount: null,
    items: [
      {
        id: 'oi-7', variantId: 'var-2', quantity: 1, unitPrice: 3200,
        variant: { id: 'var-2', sku: 'SLT-01', color: 'Sage', size: '130x170cm', material: 'Linen', price: 3200, compareAtPrice: 4100, productId: 'demo-2', product: { name: 'Sage Linen Throw', slug: 'sage-linen-throw', images: [{ id: 'img-2', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-2' }] } },
      },
    ],
    createdAt: '2026-06-22T09:00:00Z',
    updatedAt: '2026-06-22T12:00:00Z',
  },
  {
    id: 'ord-demo-006',
    userId: 'usr-4',
    guestEmail: null,
    status: 'REFUNDED',
    total: 2600,
    stripePaymentId: 'pi_demo_006',
    shippingAddress: ADDR,
    trackingNumber: 'TCS-2024-00789',
    carrier: 'TCS',
    discountCode: null,
    discountAmount: null,
    items: [
      {
        id: 'oi-8', variantId: 'var-8', quantity: 1, unitPrice: 2600,
        variant: { id: 'var-8', sku: 'WCS-MD', color: 'Walnut', size: 'Medium', material: 'Walnut Wood', price: 2600, compareAtPrice: null, productId: 'demo-8', product: { name: 'Walnut Candle Stand', slug: 'walnut-candle-stand', images: [{ id: 'img-8', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&q=60', isPrimary: true, order: 0, altText: '', productId: 'demo-8' }] } },
      },
    ],
    createdAt: '2026-06-15T14:30:00Z',
    updatedAt: '2026-06-17T11:00:00Z',
  },
];

// ─── Customers ────────────────────────────────────────────────────────────────

export const DEMO_CUSTOMERS: User[] = [
  { id: 'usr-1', name: 'Ayesha Khan', email: 'ayesha@example.com', role: 'CUSTOMER', createdAt: '2026-04-01T00:00:00Z' },
  { id: 'usr-2', name: 'Bilal Raza', email: 'bilal@example.com', role: 'CUSTOMER', createdAt: '2026-04-15T00:00:00Z' },
  { id: 'usr-3', name: 'Sara Malik', email: 'sara@example.com', role: 'CUSTOMER', createdAt: '2026-05-03T00:00:00Z' },
  { id: 'usr-4', name: 'Imran Sheikh', email: 'imran@example.com', role: 'CUSTOMER', createdAt: '2026-05-20T00:00:00Z' },
  { id: 'usr-5', name: 'Nadia Farooq', email: 'nadia@example.com', role: 'STAFF', createdAt: '2026-03-10T00:00:00Z' },
  { id: 'demo-admin-01', name: 'Demo Admin', email: 'admin@lumina.demo', role: 'ADMIN', createdAt: '2026-01-01T00:00:00Z' },
];

// ─── Revenue / Reports ────────────────────────────────────────────────────────

export const DEMO_REVENUE = {
  totalRevenue: 41_000,
  averageOrderValue: 6_833,
  orderCount: 6,
  bestsellers: [
    { variantId: 'var-4', name: 'Rattan Pendant Light — Natural/45cm', qty: 3, revenue: 26_700 },
    { variantId: 'var-7a', name: 'Linen Duvet Cover — Stone/Queen', qty: 2, revenue: 19_600 },
    { variantId: 'var-3', name: 'Marble Tray Set — White', qty: 2, revenue: 11_600 },
    { variantId: 'var-1', name: 'Ivory Velvet Cushion — Ivory/45cm', qty: 4, revenue: 7_200 },
    { variantId: 'var-5', name: 'Embroidered Bed Runner — Cream/King', qty: 1, revenue: 4_200 },
  ],
  categoryRevenue: {
    'Living Room': 16_400,
    Bedroom: 14_000,
    Lighting: 8_900,
    Dining: 5_800,
  },
};

// ─── Wishlist items (for /account/wishlist) ───────────────────────────────────

export const DEMO_WISHLIST = [
  {
    id: 'wl-1', variantId: 'var-2',
    variant: { id: 'var-2', sku: 'SLT-01', color: 'Sage', size: '130x170cm', material: 'Linen', price: 3200, compareAtPrice: 4100, productId: 'demo-2',
      product: { id: 'demo-2', name: 'Sage Linen Throw', slug: 'sage-linen-throw', images: [{ id: 'img-2', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', isPrimary: true, order: 0, altText: 'Sage Linen Throw', productId: 'demo-2' }] } },
  },
  {
    id: 'wl-2', variantId: 'var-3',
    variant: { id: 'var-3', sku: 'MTS-WH', color: 'White', size: 'Set of 2', material: 'Marble', price: 5800, compareAtPrice: null, productId: 'demo-3',
      product: { id: 'demo-3', name: 'Marble Tray Set', slug: 'marble-tray-set', images: [{ id: 'img-3', url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80', isPrimary: true, order: 0, altText: 'Marble Tray Set', productId: 'demo-3' }] } },
  },
  {
    id: 'wl-3', variantId: 'var-4',
    variant: { id: 'var-4', sku: 'RPL-45', color: 'Natural', size: '45cm', material: 'Rattan', price: 8900, compareAtPrice: 11000, productId: 'demo-4',
      product: { id: 'demo-4', name: 'Rattan Pendant Light', slug: 'rattan-pendant-light', images: [{ id: 'img-4', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', isPrimary: true, order: 0, altText: 'Rattan Pendant Light', productId: 'demo-4' }] } },
  },
];
