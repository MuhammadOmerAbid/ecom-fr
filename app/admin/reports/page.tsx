import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import { DEMO_REVENUE } from '@/lib/demo-admin-data';

interface RevenueData {
  totalRevenue: number; averageOrderValue: number; orderCount: number;
  bestsellers: Array<{ variantId: string; name: string; qty: number; revenue: number }>;
  categoryRevenue: Record<string, number>;
}

async function getRevenue(period = 'month'): Promise<RevenueData> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reports/revenue?period=${period}`, { next: { revalidate: 0 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('api error');
    const data = (await res.json()).data;
    if (data?.orderCount > 0) return data;
  } catch {}
  return DEMO_REVENUE;
}

export default async function AdminReportsPage({ searchParams }: { searchParams: { period?: string } }) {
  const session = await devAuth();
  if (!session || (session.user as { role?: string }).role !== 'ADMIN') redirect('/admin');

  const period = searchParams.period ?? 'month';
  const data = await getRevenue(period);

  const PERIODS = [{ value: 'day', label: '30 Days' }, { value: 'week', label: '12 Weeks' }, { value: 'month', label: '12 Months' }];

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <Link href="/admin" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Dashboard</Link>
            <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Reports</h1>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {PERIODS.map(({ value, label }) => (
              <Link key={value} href={`/admin/reports?period=${value}`} style={{ padding: '8px 16px', fontSize: 12, borderRadius: 4, textDecoration: 'none', background: period === value ? '#abcfb8' : '#1c1c18', color: period === value ? '#141410' : '#8b928c', border: '1px solid #2a2a26', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {label}
              </Link>
            ))}
            <Link href="/api/reports/export" style={{ padding: '8px 16px', fontSize: 12, borderRadius: 4, textDecoration: 'none', background: '#1c1c18', color: '#abcfb8', border: '1px solid #2a2a26', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Export CSV
            </Link>
          </div>
        </div>

        {/* KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
          {[
            { label: 'Total Revenue', value: formatPrice(data.totalRevenue) },
            { label: 'Average Order Value', value: formatPrice(data.averageOrderValue) },
            { label: 'Orders', value: String(data.orderCount) },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: '#141410', border: '1px solid #2a2a26', padding: '24px', borderRadius: 4 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 12px' }}>{label}</p>
              <p style={{ fontSize: 28, fontWeight: 700, color: '#e5e2dc', margin: 0 }}>{value}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Bestsellers */}
          <div style={{ background: '#141410', border: '1px solid #2a2a26', padding: '28px', borderRadius: 4 }}>
            <h2 style={{ fontSize: 14, fontWeight: 600, color: '#e5e2dc', margin: '0 0 20px' }}>Top Sellers</h2>
            {data.bestsellers.map((item, i) => (
              <div key={item.variantId} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: '#8b928c', width: 16 }}>#{i + 1}</span>
                  <span style={{ fontSize: 13, color: '#e5e2dc' }}>{item.name}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#e5e2dc', margin: '0 0 2px' }}>{item.qty} sold</p>
                  <p style={{ fontSize: 11, color: '#8b928c', margin: 0 }}>{formatPrice(item.revenue)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Category breakdown */}
          <div style={{ background: '#141410', border: '1px solid #2a2a26', padding: '28px', borderRadius: 4 }}>
            <h2 style={{ fontSize: 14, fontWeight: 600, color: '#e5e2dc', margin: '0 0 20px' }}>Revenue by Category</h2>
            {Object.entries(data.categoryRevenue).sort(([, a], [, b]) => b - a).map(([cat, rev]) => (
              <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #1c1c18' }}>
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>{cat}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#e5e2dc' }}>{formatPrice(rev)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
