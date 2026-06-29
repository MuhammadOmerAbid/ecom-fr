import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';
import type { Order } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#e6a817', PROCESSING: '#3498db', SHIPPED: '#9b59b6',
  DELIVERED: '#27ae60', CANCELLED: '#c0392b', REFUNDED: '#8b928c',
};

async function getOrders(userId: string): Promise<Order[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
    headers: { Cookie: '' }, // session forwarding handled by Next.js middleware
    next: { revalidate: 0 },
  });
  if (!res.ok) return [];
  return (await res.json()).data;
}

export default async function OrdersPage() {
  const session = await auth();
  if (!session) redirect('/login?callbackUrl=/account/orders');

  const orders = await getOrders(session.user.id!);

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 32px' }}>
          <h1 style={{ fontFamily: 'Comfortaa, cursive', fontSize: 36, fontWeight: 300, color: '#e5e2dc', marginBottom: 48 }}>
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
                <div key={order.id} style={{ background: '#141410', padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
