'use client';

import { useState } from 'react';
import type { ProductVariant } from '@/types';
import useStore from '@/store/useStore';
import { formatPrice, getStockStatus } from '@/lib/utils';

interface VariantSelectorProps {
  variants: ProductVariant[];
  productId: string;
  productName: string;
  productImage?: string;
  disabled?: boolean;
}

export default function VariantSelector({ variants, productId, productName, productImage, disabled }: VariantSelectorProps) {
  const [selectedId, setSelectedId] = useState(variants[0]?.id ?? '');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useStore();

  const selected = variants.find((v) => v.id === selectedId) ?? variants[0];
  const stockStatus = selected?.inventory
    ? getStockStatus(selected.inventory.quantity, selected.inventory.reorderPoint)
    : 'OUT_OF_STOCK';
  const maxQty = selected?.inventory?.quantity ?? 0;

  // Group variants by color for visual swatches, show size as separate buttons
  const colors = Array.from(new Set(variants.map((v) => v.color).filter(Boolean)));
  const sizesForColor = variants.filter((v) => v.color === selected?.color);

  function handleAddToCart() {
    if (!selected || disabled || stockStatus === 'OUT_OF_STOCK') return;
    const variantLabel = [selected.color, selected.size, selected.material]
      .filter(Boolean).join(' / ');
    addToCart({
      id: selected.id,
      productId,
      variantId: selected.id,
      name: productName,
      sub: variantLabel || selected.sku,
      sku: selected.sku,
      price: Number(selected.price),
      image: productImage ?? '',
      quantity: qty,
      maxQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  const btnBase = {
    padding: '8px 14px', fontSize: 12, cursor: 'pointer', borderRadius: 3,
    letterSpacing: '0.1em', textTransform: 'uppercase' as const, border: '1px solid',
  };

  return (
    <div>
      {/* Color swatches */}
      {colors.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8b928c', marginBottom: 10 }}>
            Color — <span style={{ color: '#c1c8c2' }}>{selected?.color}</span>
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {colors.map((color) => {
              const variantForColor = variants.find((v) => v.color === color);
              const isActive = selected?.color === color;
              return (
                <button key={color} onClick={() => variantForColor && setSelectedId(variantForColor.id)} style={{ ...btnBase, background: isActive ? '#abcfb8' : '#1c1c18', color: isActive ? '#141410' : '#c1c8c2', borderColor: isActive ? '#abcfb8' : '#424843' }}>
                  {color}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size buttons */}
      {sizesForColor.length > 1 && (
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8b928c', marginBottom: 10 }}>
            Size — <span style={{ color: '#c1c8c2' }}>{selected?.size}</span>
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {sizesForColor.map((v) => {
              const isActive = v.id === selectedId;
              const isOut = getStockStatus(v.inventory?.quantity ?? 0, v.inventory?.reorderPoint ?? 0) === 'OUT_OF_STOCK';
              return (
                <button key={v.id} onClick={() => !isOut && setSelectedId(v.id)} style={{ ...btnBase, background: isActive ? '#abcfb8' : '#1c1c18', color: isActive ? '#141410' : isOut ? '#424843' : '#c1c8c2', borderColor: isActive ? '#abcfb8' : '#424843', cursor: isOut ? 'not-allowed' : 'pointer', opacity: isOut ? 0.5 : 1 }}>
                  {v.size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 24 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: '#e5e2dc' }}>{formatPrice(Number(selected?.price ?? 0))}</span>
        {selected?.compareAtPrice && (
          <span style={{ fontSize: 14, color: '#8b928c', textDecoration: 'line-through' }}>{formatPrice(Number(selected.compareAtPrice))}</span>
        )}
      </div>

      {/* Quantity + Add to cart */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ display: 'flex', border: '1px solid #424843', borderRadius: 4, overflow: 'hidden' }}>
          <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 40, background: '#1c1c18', border: 'none', color: '#e5e2dc', cursor: 'pointer', fontSize: 18 }}>−</button>
          <span style={{ width: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e5e2dc', fontSize: 14, background: '#141410' }}>{qty}</span>
          <button onClick={() => setQty(Math.min(maxQty, qty + 1))} style={{ width: 40, background: '#1c1c18', border: 'none', color: '#e5e2dc', cursor: 'pointer', fontSize: 18 }}>+</button>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={disabled || stockStatus === 'OUT_OF_STOCK'}
          style={{ flex: 1, background: added ? '#27ae60' : '#abcfb8', color: '#141410', border: 'none', padding: '14px 24px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: disabled || stockStatus === 'OUT_OF_STOCK' ? 'not-allowed' : 'pointer', borderRadius: 4, opacity: disabled || stockStatus === 'OUT_OF_STOCK' ? 0.5 : 1, transition: 'background 0.3s' }}
        >
          {added ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
