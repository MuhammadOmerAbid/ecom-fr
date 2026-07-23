import { devAuth } from '@/lib/demo-auth';
import Link from 'next/link';

const METRIC_CARDS = [
  { label: 'Total Revenue', value: '—', href: '/admin/reports' },
  { label: 'Orders Today', value: '—', href: '/admin/orders' },
  { label: 'Low Stock', value: '—', href: '/admin/inventory' },
  { label: 'Active Customers', value: '—', href: '/admin/customers' },
];

export default async function AdminDashboard() {
  const session = await devAuth();

  return (
    <div style={{ padding: '40px 48px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '0 0 4px' }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: '#8b928c', margin: 0 }}>Welcome back, {session?.user?.name}</p>
      </div>

      {/* Metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 48 }}>
        {METRIC_CARDS.map(({ label, value, href }) => (
          <Link key={label} href={href} style={{ background: '#141410', border: '1px solid #2a2a26', padding: '24px', borderRadius: 4, textDecoration: 'none', display: 'block' }}>
            <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 12px' }}>{label}</p>
            <p style={{ fontSize: 28, fontWeight: 700, color: '#e5e2dc', margin: 0 }}>{value}</p>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ background: '#141410', border: '1px solid #2a2a26', padding: '28px', borderRadius: 4 }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#e5e2dc', margin: '0 0 16px' }}>Quick Actions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link href="/admin/products/new" style={{ fontSize: 13, color: '#abcfb8', textDecoration: 'none' }}>+ Add New Product</Link>
            <Link href="/admin/orders?status=PENDING" style={{ fontSize: 13, color: '#abcfb8', textDecoration: 'none' }}>View Pending Orders</Link>
            <Link href="/admin/inventory?status=low" style={{ fontSize: 13, color: '#abcfb8', textDecoration: 'none' }}>Check Low Stock</Link>
            <Link href="/admin/discounts" style={{ fontSize: 13, color: '#abcfb8', textDecoration: 'none' }}>Manage Discount Codes</Link>
            <Link href="/admin/inventory/audit" style={{ fontSize: 13, color: '#abcfb8', textDecoration: 'none' }}>View Audit Log</Link>
          </div>
        </div>
        <div style={{ background: '#141410', border: '1px solid #2a2a26', padding: '28px', borderRadius: 4 }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#e5e2dc', margin: '0 0 16px' }}>Recent Activity</h2>
          <p style={{ fontSize: 13, color: '#8b928c' }}>No recent activity.</p>
        </div>
      </div>
    </div>
  );
}
