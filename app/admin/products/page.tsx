import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import type { Product } from '@/types';
import { DEMO_PRODUCTS } from '@/lib/demo-products';
import { formatPrice } from '@/lib/utils';

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?pageSize=50`, { next: { revalidate: 0 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('api error');
    const data = (await res.json()).data;
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  return DEMO_PRODUCTS;
}

export default async function AdminProductsPage() {
  const session = await devAuth();
  if (!session || !['ADMIN', 'STAFF'].includes((session.user as { role?: string }).role ?? '')) redirect('/');

  const products = await getProducts();

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <Link href="/admin" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Dashboard</Link>
            <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Products</h1>
          </div>
          <Link href="/admin/products/new" style={{ background: '#abcfb8', color: '#141410', padding: '10px 20px', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', borderRadius: 4, textDecoration: 'none' }}>
            + Add Product
          </Link>
        </div>

        <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px 100px 80px 80px', padding: '12px 20px', background: '#1c1c18', borderBottom: '1px solid #2a2a26' }}>
            {['Product', 'Category', 'Price', 'Stock', 'Status'].map((h) => (
              <span key={h} style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c' }}>{h}</span>
            ))}
          </div>
          {products.map((p) => {
            const totalStock = p.variants.reduce((s, v) => s + (v.inventory?.quantity ?? 0), 0);
            return (
              <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 100px 80px 80px', padding: '16px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: 14, color: '#e5e2dc', fontWeight: 500, margin: '0 0 2px' }}>{p.name}</p>
                  <p style={{ fontSize: 11, color: '#8b928c', margin: 0 }}>{p.variants.length} variant(s)</p>
                </div>
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>{p.category?.name}</span>
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>{formatPrice(Number(p.variants[0]?.price ?? 0))}</span>
                <span style={{ fontSize: 13, color: totalStock === 0 ? '#c0392b' : totalStock < 10 ? '#e6a817' : '#c1c8c2' }}>{totalStock}</span>
                <span style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: p.isActive ? '#abcfb8' : '#8b928c' }}>
                  {p.isActive ? 'Active' : 'Draft'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
