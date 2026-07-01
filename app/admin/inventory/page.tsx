import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { DEMO_INVENTORY, type AdminInventoryRecord } from '@/lib/demo-admin-data';

async function getInventory(status?: string): Promise<AdminInventoryRecord[]> {
  try {
    const params = new URLSearchParams({ ...(status && { status }) });
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/inventory?${params}`, { next: { revalidate: 0 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('api error');
    const data = (await res.json()).data;
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  // Filter demo data by status if requested
  if (status === 'low') return DEMO_INVENTORY.filter((r) => r.quantity > 0 && r.quantity <= r.reorderPoint);
  if (status === 'out') return DEMO_INVENTORY.filter((r) => r.quantity === 0);
  return DEMO_INVENTORY;
}

export default async function AdminInventoryPage({ searchParams }: { searchParams: { status?: string } }) {
  const session = await devAuth();
  if (!session || !['ADMIN', 'STAFF'].includes((session.user as { role?: string }).role ?? '')) redirect('/');

  const records = await getInventory(searchParams.status);

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <Link href="/admin" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Dashboard</Link>
            <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Inventory</h1>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link href="/admin/inventory" style={{ background: !searchParams.status ? '#abcfb8' : '#1c1c18', border: '1px solid #424843', color: !searchParams.status ? '#141410' : '#c1c8c2', padding: '10px 16px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: 4, textDecoration: 'none' }}>
              All
            </Link>
            <Link href="/admin/inventory?status=low" style={{ background: searchParams.status === 'low' ? '#e6a817' : '#1c1c18', border: '1px solid #424843', color: searchParams.status === 'low' ? '#141410' : '#e6a817', padding: '10px 16px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: 4, textDecoration: 'none' }}>
              Low Stock
            </Link>
            <Link href="/admin/inventory?status=out" style={{ background: searchParams.status === 'out' ? '#c0392b' : '#1c1c18', border: '1px solid #424843', color: searchParams.status === 'out' ? '#fff' : '#c0392b', padding: '10px 16px', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: 4, textDecoration: 'none' }}>
              Out of Stock
            </Link>
          </div>
        </div>

        <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 80px 100px 100px 80px', padding: '12px 20px', background: '#1c1c18', borderBottom: '1px solid #2a2a26' }}>
            {['Product', 'SKU', 'Stock', 'Reorder At', 'Reorder Qty', 'Action'].map((h) => (
              <span key={h} style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c' }}>{h}</span>
            ))}
          </div>
          {records.length === 0 && (
            <p style={{ padding: '32px 20px', color: '#8b928c', fontSize: 13 }}>No inventory records match this filter.</p>
          )}
          {records.map((r) => {
            const isOut = r.quantity === 0;
            const isLow = !isOut && r.quantity <= r.reorderPoint;
            return (
              <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '1fr 160px 80px 100px 100px 80px', padding: '14px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#e5e2dc', margin: '0 0 2px', fontWeight: 500 }}>{r.variant.product.name}</p>
                  <p style={{ fontSize: 11, color: '#8b928c', margin: 0 }}>
                    {[r.variant.color, r.variant.size].filter(Boolean).join(' / ')}
                  </p>
                </div>
                <span style={{ fontSize: 12, color: '#8b928c', fontFamily: 'monospace' }}>{r.sku}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: isOut ? '#c0392b' : isLow ? '#e6a817' : '#27ae60' }}>{r.quantity}</span>
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>{r.reorderPoint}</span>
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>{r.reorderQty}</span>
                <Link href={`/admin/inventory/${r.variant.id}/adjust`} style={{ fontSize: 11, color: '#abcfb8', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Adjust
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
