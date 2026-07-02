'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Product } from '@/types';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/storefront/ProductGrid';
import { DEMO_PRODUCTS } from '@/lib/demo-products';

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (q.length < 2) { setProducts([]); return; }
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(3000) })
      .then((r) => r.ok ? r.json() : null)
      .then((json) => {
        const data: Product[] = json?.data ?? [];
        setProducts(
          data.length > 0
            ? data
            : DEMO_PRODUCTS.filter((p) =>
                p.name.toLowerCase().includes(q.toLowerCase()) ||
                p.description?.toLowerCase().includes(q.toLowerCase()) ||
                p.tags?.some((t: string) => t.toLowerCase().includes(q.toLowerCase()))
              )
        );
      })
      .catch(() =>
        setProducts(
          DEMO_PRODUCTS.filter((p) =>
            p.name.toLowerCase().includes(q.toLowerCase()) ||
            p.description?.toLowerCase().includes(q.toLowerCase())
          )
        )
      )
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 1360, margin: '0 auto', padding: '48px 32px' }}>
          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 8px' }}>
              Search
            </p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 300, color: '#e5e2dc', margin: 0 }}>
              {q ? `"${q}"` : 'Search Products'}
            </h1>
            {!loading && q.length >= 2 && (
              <p style={{ fontSize: 13, color: '#8b928c', marginTop: 8 }}>
                {products.length} result{products.length !== 1 ? 's' : ''} found
              </p>
            )}
          </div>

          {q.length < 2 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ fontSize: 14, color: '#8b928c' }}>Enter at least 2 characters to search.</p>
            </div>
          ) : loading ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ fontSize: 14, color: '#8b928c' }}>Searching…</p>
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ fontSize: 14, color: '#8b928c', marginBottom: 16 }}>No products found for &quot;{q}&quot;.</p>
              <a href="/shop" style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#abcfb8', textDecoration: 'none' }}>
                Browse all products →
              </a>
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchResults />
    </Suspense>
  );
}
