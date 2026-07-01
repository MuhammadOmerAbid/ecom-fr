import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import type { Order } from '@/types';
import { DEMO_ORDERS } from '@/lib/demo-admin-data';
import { formatPrice, formatDate } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#e6a817', PROCESSING: '#3498db', SHIPPED: '#9b59b6',
  DELIVERED: '#27ae60', CANCELLED: '#c0392b', REFUNDED: '#8b928c',
};

async function getOrders(status?: string): Promise<Order[]> {
  try {
    const params = new URLSearchParams({ ...(status && { status }) });
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders?${params}`, { next: { revalidate: 0 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('api error');
    const data = (await res.json()).data;
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  if (status) return DEMO_ORDERS.filter((o) => o.status === status);
  return DEMO_ORDERS;
}

export default async function AdminOrdersPage({ searchParams }: { searchParams: { status?: string } }) {
  const session = await devAuth();
  if (!session || !['ADMIN', 'STAFF'].includes((session.user as { role?: string }).role ?? '')) redirect('/');

  const orders = await getOrders(searchParams.status);

  const STATUS_TABS = ['All', 'PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ marginBottom: 32 }}>
          <Link href="/admin" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Dashboard</Link>
          <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Orders</h1>
        </div>

        <div style={{ display: 'flex', gap: 0, marginBottom: 28, borderBottom: '1px solid #2a2a26' }}>
          {STATUS_TABS.map((s) => {
            const val = s === 'All' ? undefined : s;
            const active = (searchParams.status ?? 'All') === s;
            return (
              <Link key={s} href={val ? `/admin/orders?status=${val}` : '/admin/orders'} style={{ padding: '10px 16px', fontSize: 12, textDecoration: 'none', color: active ? '#abcfb8' : '#8b928c', borderBottom: active ? '2px solid #abcfb8' : '2px solid transparent', marginBottom: -1, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {s}
              </Link>
            );
          })}
        </div>

        <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 100px 80px 100px', padding: '12px 20px', background: '#1c1c18', borderBottom: '1px solid #2a2a26' }}>
            {['Order ID', 'Customer', 'Date', 'Total', 'Status'].map((h) => (
              <span key={h} style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c' }}>{h}</span>
            ))}
          </div>
          {orders.length === 0 && (
            <p style={{ padding: '32px 20px', color: '#8b928c', fontSize: 13 }}>No orders found.</p>
          )}
          {orders.map((order) => (
            <div key={order.id} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 100px 80px 100px', padding: '16px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
              <Link href={`/admin/orders/${order.id}`} style={{ fontSize: 12, color: '#abcfb8', fontFamily: 'monospace', textDecoration: 'none' }}>#{order.id.slice(-8).toUpperCase()}</Link>
              <span style={{ fontSize: 13, color: '#e5e2dc' }}>{(order as { user?: { name?: string } }).user?.name ?? order.guestEmail ?? 'Guest'}</span>
              <span style={{ fontSize: 12, color: '#8b928c' }}>{formatDate(order.createdAt.toString())}</span>
              <span style={{ fontSize: 13, color: '#e5e2dc', fontWeight: 600 }}>{formatPrice(Number(order.total))}</span>
              <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: STATUS_COLORS[order.status] ?? '#8b928c' }}>
                {order.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
