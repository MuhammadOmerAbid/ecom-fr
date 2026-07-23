'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Products', href: '/admin/products' },
  { label: 'Inventory', href: '/admin/inventory' },
  { label: 'Audit Log', href: '/admin/inventory/audit' },
  { label: 'Orders', href: '/admin/orders' },
  { label: 'Customers', href: '/admin/customers' },
  { label: 'Discounts', href: '/admin/discounts' },
  { label: 'Reports', href: '/admin/reports' },
];

interface AdminSidebarProps {
  userName?: string | null;
  userRole?: string;
}

export default function AdminSidebar({ userName, userRole }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 220, flexShrink: 0, background: '#141410', borderRight: '1px solid #2a2a26',
        display: 'flex', flexDirection: 'column', padding: '32px 0',
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
      }}
    >
      <div style={{ padding: '0 24px 32px', borderBottom: '1px solid #2a2a26', marginBottom: 16 }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: '#e5e2dc', margin: '0 0 2px' }}>LuminaDecor</p>
        <p style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: 0 }}>Admin Panel</p>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {NAV_LINKS.map(({ label, href }) => {
          const isActive = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              style={{
                padding: '10px 24px', fontSize: 13, textDecoration: 'none',
                color: isActive ? '#abcfb8' : '#c1c8c2',
                background: isActive ? '#1c1c18' : 'transparent',
                borderLeft: isActive ? '2px solid #abcfb8' : '2px solid transparent',
              }}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '16px 24px 0', borderTop: '1px solid #2a2a26', marginTop: 16 }}>
        <Link href="/" style={{ display: 'block', fontSize: 12, color: '#8b928c', textDecoration: 'none', marginBottom: 14 }}>
          ← View Store
        </Link>
        {userName && (
          <div>
            <p style={{ fontSize: 12, color: '#e5e2dc', margin: '0 0 2px' }}>{userName}</p>
            <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#8b928c', margin: 0 }}>{userRole}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
