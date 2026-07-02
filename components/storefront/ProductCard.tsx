'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/types';
import { formatPrice, getStockStatus } from '@/lib/utils';
import useStore from '@/store/useStore';

interface ProductCardProps { product: Product }

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore();
  const primaryImage = product.images.find((i) => i.isPrimary) ?? product.images[0];
  const primaryVariant = product.variants[0];
  const stockStatus = primaryVariant?.inventory
    ? getStockStatus(primaryVariant.inventory.quantity, primaryVariant.inventory.reorderPoint)
    : 'OUT_OF_STOCK';

  const isOnSale = primaryVariant?.compareAtPrice && Number(primaryVariant.compareAtPrice) > Number(primaryVariant.price);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    if (!primaryVariant || stockStatus === 'OUT_OF_STOCK') return;
    addToCart({
      id: primaryVariant.id,
      productId: product.id,
      variantId: primaryVariant.id,
      name: product.name,
      sku: primaryVariant.sku,
      price: Number(primaryVariant.price),
      image: primaryImage?.url ?? '',
      quantity: 1,
      maxQty: primaryVariant.inventory?.quantity ?? 0,
    });
  }

  return (
    <Link href={`/product/${product.slug}`} style={{ display: 'block', textDecoration: 'none' }} className="product-card">
      {/* Image container */}
      <div style={{ position: 'relative', aspectRatio: '3/4', background: '#1a1a16', overflow: 'hidden', marginBottom: 16 }}>
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
            style={{ objectFit: 'cover', transition: 'transform 0.7s ease' }}
            className="product-card-img"
          />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1c1c18' }}>
            <span style={{ color: '#2a2a26', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase' }}>No Image</span>
          </div>
        )}

        {/* Badges */}
        <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {isOnSale && (
            <span style={{ background: '#abcfb8', color: '#141410', fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '4px 8px' }}>
              Sale
            </span>
          )}
          {stockStatus === 'LOW_STOCK' && (
            <span style={{ background: '#e6a817', color: '#141410', fontSize: 9, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '4px 8px' }}>
              Low Stock
            </span>
          )}
        </div>

        {/* Sold out overlay */}
        {stockStatus === 'OUT_OF_STOCK' && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,20,16,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#e5e2dc' }}>Sold Out</span>
          </div>
        )}

        {/* Quick add — slides up on hover via CSS */}
        {stockStatus !== 'OUT_OF_STOCK' && (
          <button
            onClick={handleAddToCart}
            className="quick-add"
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(20,20,16,0.92)', backdropFilter: 'blur(8px)', color: '#abcfb8', border: 'none', padding: '14px', fontSize: 10, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', cursor: 'pointer', transform: 'translateY(100%)', transition: 'transform 0.35s ease' }}
          >
            + Add to Cart
          </button>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '0 2px' }}>
        <p style={{ fontSize: 10, color: '#8b928c', margin: '0 0 6px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          {product.category?.name}
        </p>
        <h3 style={{ fontSize: 15, fontWeight: 400, color: '#e5e2dc', margin: '0 0 10px', lineHeight: 1.3, fontFamily: 'var(--font-display)' }}>
          {product.name}
        </h3>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: '#e5e2dc' }}>
            {formatPrice(Number(primaryVariant?.price ?? 0))}
          </span>
          {isOnSale && (
            <span style={{ fontSize: 12, color: '#424843', textDecoration: 'line-through' }}>
              {formatPrice(Number(primaryVariant!.compareAtPrice))}
            </span>
          )}
        </div>
      </div>

      <style>{`
        .product-card:hover .product-card-img { transform: scale(1.06); }
        .product-card:hover .quick-add { transform: translateY(0); }
      `}</style>
    </Link>
  );
}
