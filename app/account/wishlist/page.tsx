'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { DEMO_WISHLIST } from '@/lib/demo-admin-data';
import { formatPrice } from '@/lib/utils';
import useStore from '@/store/useStore';

export default function WishlistPage() {
  const [items, setItems] = useState(DEMO_WISHLIST);
  const { addToCart } = useStore();

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function moveToCart(item: typeof DEMO_WISHLIST[0]) {
    addToCart({
      id: item.variantId,
      name: item.variant.product.name,
      price: item.variant.price,
      image: item.variant.product.images[0]?.url,
      sub: [item.variant.color, item.variant.size].filter(Boolean).join(' / '),
      variantId: item.variantId,
      sku: item.variant.sku,
    });
    removeItem(item.id);
  }

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 48, alignItems: 'start' }}>
            {/* Sidebar nav */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { href: '/account', label: 'Overview' },
                { href: '/account/orders', label: 'Orders' },
                { href: '/account/wishlist', label: 'Wishlist' },
              ].map(({ href, label }) => (
                <Link key={href} href={href} style={{ padding: '10px 14px', fontSize: 13, color: '#c1c8c2', textDecoration: 'none', borderRadius: 4, background: href === '/account/wishlist' ? '#1c1c18' : 'transparent' }}>
                  {label}
                </Link>
              ))}
            </nav>

            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 300, color: '#e5e2dc', marginBottom: 32 }}>
                Wishlist ({items.length})
              </h1>

              {items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '80px 0' }}>
                  <p style={{ color: '#8b928c', marginBottom: 20 }}>Your wishlist is empty.</p>
                  <Link href="/shop" style={{ color: '#abcfb8', fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Browse Collection →</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: '#2a2a26' }}>
                  {items.map((item) => {
                    const { variant } = item;
                    const img = variant.product.images[0]?.url;
                    const inStock = true; // demo items are in stock
                    return (
                      <div key={item.id} style={{ background: '#141410', padding: '20px 24px', display: 'flex', gap: 20, alignItems: 'center' }}>
                        {/* Image */}
                        <div style={{ width: 80, height: 80, flexShrink: 0, borderRadius: 4, overflow: 'hidden', background: '#1c1c18', position: 'relative' }}>
                          {img && (
                            <Image src={img} alt={variant.product.name} fill style={{ objectFit: 'cover' }} sizes="80px" />
                          )}
                        </div>

                        {/* Info */}
                        <div style={{ flex: 1 }}>
                          <Link href={`/product/${variant.product.slug}`} style={{ fontSize: 14, color: '#e5e2dc', textDecoration: 'none', fontWeight: 500 }}>
                            {variant.product.name}
                          </Link>
                          <p style={{ fontSize: 12, color: '#8b928c', margin: '4px 0 8px' }}>
                            {[variant.color, variant.size].filter(Boolean).join(' / ')}
                          </p>
                          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <span style={{ fontSize: 15, fontWeight: 700, color: '#e5e2dc' }}>{formatPrice(variant.price)}</span>
                            {variant.compareAtPrice && (
                              <span style={{ fontSize: 12, color: '#8b928c', textDecoration: 'line-through' }}>{formatPrice(variant.compareAtPrice)}</span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                          <button
                            onClick={() => moveToCart(item)}
                            disabled={!inStock}
                            style={{ padding: '8px 16px', background: '#abcfb8', color: '#141410', border: 'none', borderRadius: 4, fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer' }}
                          >
                            Add to Cart
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            style={{ background: 'none', border: 'none', color: '#8b928c', fontSize: 11, cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {items.length > 0 && (
                <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => {
                      items.forEach((item) => moveToCart(item));
                    }}
                    style={{ padding: '12px 24px', background: '#1c1c18', border: '1px solid #2a2a26', color: '#abcfb8', borderRadius: 4, fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer' }}
                  >
                    Move All to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
