'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { DEMO_ORDERS } from '@/lib/demo-admin-data';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Order } from '@/types';

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#e6a817', PROCESSING: '#3498db', SHIPPED: '#9b59b6',
  DELIVERED: '#27ae60', CANCELLED: '#c0392b', REFUNDED: '#8b928c',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`)
      .then((r) => r.ok ? r.json() : null)
      .then((json) => {
        const data = json?.data;
        setOrders(Array.isArray(data) && data.length > 0 ? data : DEMO_ORDERS);
      })
      .catch(() => setOrders(DEMO_ORDERS));
  }, []);

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 32px' }}>
          {/* Sidebar nav */}
          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 48, alignItems: 'start' }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { href: '/account', label: 'Overview' },
                { href: '/account/orders', label: 'Orders' },
                { href: '/account/wishlist', label: 'Wishlist' },
              ].map(({ href, label }) => (
                <Link key={href} href={href} style={{ padding: '10px 14px', fontSize: 13, color: '#c1c8c2', textDecoration: 'none', borderRadius: 4, background: href === '/account/orders' ? '#1c1c18' : 'transparent' }}>
                  {label}
                </Link>
              ))}
            </nav>

            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 300, color: '#e5e2dc', marginBottom: 32 }}>
                Order History
              </h1>

              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '80px 0' }}>
                  <p style={{ color: '#8b928c', marginBottom: 20 }}>No orders yet.</p>
                  <Link href="/shop" style={{ color: '#abcfb8', fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Shop Now →</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: '#2a2a26' }}>
                  {orders.map((order) => (
                    <Link key={order.id} href={`/account/orders/${order.id}`} style={{ background: '#141410', padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}>
                      <div>
                        <p style={{ fontSize: 12, color: '#8b928c', marginBottom: 4 }}>#{order.id.slice(-8).toUpperCase()}</p>
                        <p style={{ fontSize: 13, color: '#e5e2dc', marginBottom: 4 }}>{order.items?.length ?? 0} item(s)</p>
                        <p style={{ fontSize: 12, color: '#8b928c' }}>{formatDate(order.createdAt.toString())}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: 15, fontWeight: 700, color: '#e5e2dc', marginBottom: 8 }}>{formatPrice(Number(order.total))}</p>
                        <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: STATUS_COLORS[order.status] ?? '#8b928c' }}>
                          {order.status}
                        </span>
                      </div>
                    </Link>
                  ))}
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
