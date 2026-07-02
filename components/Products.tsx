'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import useStore from '@/store/useStore';
import { formatPrice } from '@/lib/utils';

const PRODUCTS = [
  { id: 'ivory-velvet-cushion', slug: 'ivory-velvet-cushion', name: 'Ivory Velvet Cushion', sub: 'VELVET · 45CM', price: 1800, compareAt: 2400, isNew: true, img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
  { id: 'sage-linen-throw', slug: 'sage-linen-throw', name: 'Sage Linen Throw', sub: 'STONEWASHED LINEN', price: 3200, compareAt: null, isNew: false, img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
  { id: 'rattan-pendant-light', slug: 'rattan-pendant-light', name: 'Rattan Pendant', sub: 'NATURAL RATTAN', price: 8900, compareAt: 11000, isNew: false, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80' },
  { id: 'marble-tray-set', slug: 'marble-tray-set', name: 'Marble Tray Set', sub: 'WHITE MARBLE', price: 5800, compareAt: null, isNew: true, img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80' },
  { id: 'walnut-candle-stand', slug: 'walnut-candle-stand', name: 'Walnut Candle Stand', sub: 'SOLID WALNUT', price: 2600, compareAt: null, isNew: false, img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80' },
];

export default function Products() {
  const railRef = useRef<HTMLDivElement>(null);
  const addToCart = useStore((s) => s.addToCart);

  const scroll = (dir: number) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * Math.min(360, railRef.current.clientWidth * 0.85), behavior: 'smooth' });
  };

  useEffect(() => {
    railRef.current?.querySelectorAll('.bzoom-parent').forEach((parent) => {
      const zoom = parent.querySelector('.bzoom') as HTMLElement | null;
      if (!zoom) return;
      parent.addEventListener('mouseenter', () => { zoom.style.transform = 'scale(1.07)'; });
      parent.addEventListener('mouseleave', () => { zoom.style.transform = 'scale(1)'; });
    });
  }, []);

  return (
    <section id="shop" style={{ padding: '120px 0' }} className="products-section">
      <div
        style={{ maxWidth: 1440, margin: '0 auto', padding: '0 80px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, marginBottom: 44 }}
        className="products-head"
      >
        <div>
          <h2
            style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 700, letterSpacing: '-.035em', lineHeight: 1.12, margin: 0 }}
            className="h2-resp"
          >
            Designer Favorites
          </h2>
          <p style={{ fontSize: 16, color: '#c1c8c2', margin: '14px 0 0' }}>
            Hand-selected pieces our curators return to, again and again.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }} className="scroll-btns">
          {(['arrow_back', 'arrow_forward'] as const).map((icon, i) => (
            <button
              key={icon}
              onClick={() => scroll(i === 0 ? -1 : 1)}
              style={{
                width: 48,
                height: 48,
                borderRadius: 9999,
                border: '1px solid #424843',
                background: 'transparent',
                color: '#e5e2dc',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background .2s, border-color .2s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#1c1c18'; (e.currentTarget as HTMLElement).style.borderColor = '#abcfb8'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = '#424843'; }}
            >
              <span className="ms" style={{ fontSize: 22 }}>{icon}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={railRef}
        className="norail"
        style={{ display: 'flex', gap: 24, overflowX: 'auto', padding: '8px 80px 28px', scrollSnapType: 'x mandatory' }}
      >
        {PRODUCTS.map((p) => (
          <div key={p.id} style={{ flex: 'none', width: 300, scrollSnapAlign: 'start' }} className="product-card">
            <Link href={`/product/${p.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
              <div className="bzoom-parent" style={{ position: 'relative', width: '100%', aspectRatio: '4/5', background: '#2a2a26', borderRadius: 20, overflow: 'hidden', marginBottom: 18 }}>
                <div className="bzoom" style={{ position: 'absolute', inset: 0, backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.6s ease' }} />
                {p.isNew && (
                  <div style={{ position: 'absolute', top: 14, right: 14, background: '#abcfb8', color: '#163627', fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: 9999 }}>
                    New
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 600, color: '#e5e2dc', margin: '0 0 4px' }}>{p.name}</h4>
                  <p style={{ fontSize: 11, letterSpacing: '.08em', color: '#8b928c', margin: 0 }}>{p.sub}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#e5e2dc', display: 'block' }}>{formatPrice(p.price)}</span>
                  {p.compareAt && <span style={{ fontSize: 12, color: '#424843', textDecoration: 'line-through' }}>{formatPrice(p.compareAt)}</span>}
                </div>
              </div>
            </Link>
            <button
              onClick={() => addToCart({ id: p.id, productId: p.id, variantId: `${p.id}-default`, name: p.name, sku: p.id.toUpperCase(), price: p.price, image: p.img, quantity: 1, maxQty: 99 })}
              style={{ width: '100%', background: 'transparent', color: '#abcfb8', border: '1px solid rgba(171,207,184,.35)', borderRadius: 9999, padding: '10px 0', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'background .2s, border-color .2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(171,207,184,.1)'; (e.currentTarget as HTMLElement).style.borderColor = '#abcfb8'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(171,207,184,.35)'; }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          .products-section { padding: 72px 0 !important; }
          .products-head { padding: 0 20px !important; }
          .scroll-btns { display: none !important; }
          .h2-resp { font-size: 30px !important; }
          div[ref] { padding: 8px 20px 28px !important; }
          .product-card { width: 74vw !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .products-head { padding: 0 40px !important; }
        }
      `}</style>
    </section>
  );
}
