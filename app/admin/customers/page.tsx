import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import type { User } from '@/types';
import { DEMO_CUSTOMERS } from '@/lib/demo-admin-data';

async function getCustomers(): Promise<User[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, { next: { revalidate: 0 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('api error');
    const data = (await res.json()).data;
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  return DEMO_CUSTOMERS;
}

export default async function AdminCustomersPage() {
  const session = await devAuth();
  if (!session || (session.user as { role?: string }).role !== 'ADMIN') redirect('/admin');

  const customers = await getCustomers();

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ marginBottom: 32 }}>
          <Link href="/admin" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Dashboard</Link>
          <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Customers</h1>
        </div>

        <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px 80px 120px', padding: '12px 20px', background: '#1c1c18', borderBottom: '1px solid #2a2a26' }}>
            {['Customer', 'Email', 'Role', 'Joined'].map((h) => (
              <span key={h} style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c' }}>{h}</span>
            ))}
          </div>
          {customers.map((c) => (
            <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '1fr 200px 80px 120px', padding: '14px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#2a2a26', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 14, color: '#8b928c' }}>{c.name?.[0]?.toUpperCase() ?? '?'}</span>
                </div>
                <span style={{ fontSize: 14, color: '#e5e2dc' }}>{c.name}</span>
              </div>
              <span style={{ fontSize: 12, color: '#8b928c' }}>{c.email}</span>
              <span style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: c.role === 'ADMIN' ? '#abcfb8' : c.role === 'STAFF' ? '#3498db' : '#8b928c' }}>
                {c.role}
              </span>
              <span style={{ fontSize: 12, color: '#8b928c' }}>{c.createdAt ? formatDate(c.createdAt.toString()) : '—'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
