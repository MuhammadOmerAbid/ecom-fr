'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Order } from '@/types';

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#e6a817', PROCESSING: '#3498db', SHIPPED: '#9b59b6',
  DELIVERED: '#27ae60', CANCELLED: '#c0392b', REFUNDED: '#8b928c',
};

const STATUS_STEPS = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED'];

export default function CustomerOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then((json) => setOrder(json.data))
      .catch(() => setError('Order not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const activeStep = STATUS_STEPS.indexOf(order?.status ?? '');

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 32px' }}>
          <Link href="/account/orders" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← My Orders</Link>

          {loading && <p style={{ color: '#8b928c', fontSize: 13, marginTop: 32 }}>Loading…</p>}
          {error && <p style={{ color: '#c0392b', fontSize: 13, marginTop: 32 }}>{error}</p>}

          {order && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', margin: '24px 0 40px' }}>
                <div>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 300, color: '#e5e2dc', margin: '0 0 6px' }}>
                    Order #{order.id.slice(-8).toUpperCase()}
                  </h1>
                  <p style={{ fontSize: 12, color: '#8b928c', margin: 0 }}>{formatDate(order.createdAt)}</p>
                </div>
                <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: STATUS_COLORS[order.status] ?? '#8b928c', border: `1px solid ${STATUS_COLORS[order.status] ?? '#8b928c'}`, padding: '6px 12px', borderRadius: 2 }}>
                  {order.status}
                </span>
              </div>

              {/* Progress tracker — only for active statuses */}
              {activeStep >= 0 && (
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
                  {STATUS_STEPS.map((step, i) => (
                    <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < STATUS_STEPS.length - 1 ? 1 : 0 }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: i <= activeStep ? '#abcfb8' : '#2a2a26', border: `2px solid ${i <= activeStep ? '#abcfb8' : '#424843'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {i <= activeStep && (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#141410" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                          )}
                        </div>
                        <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: i <= activeStep ? '#abcfb8' : '#8b928c', margin: '6px 0 0', whiteSpace: 'nowrap' }}>{step}</p>
                      </div>
                      {i < STATUS_STEPS.length - 1 && (
                        <div style={{ flex: 1, height: 2, background: i < activeStep ? '#abcfb8' : '#2a2a26', margin: '0 8px 16px' }} />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {order.trackingNumber && (
                <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', borderRadius: 4, padding: '16px 20px', marginBottom: 32 }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 4px' }}>Tracking</p>
                  <p style={{ fontSize: 14, color: '#e5e2dc', margin: 0 }}>
                    {order.carrier && <span style={{ color: '#8b928c', marginRight: 8 }}>{order.carrier} ·</span>}
                    {order.trackingNumber}
                  </p>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32, alignItems: 'start' }}>
                {/* Items */}
                <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', padding: '16px 20px', borderBottom: '1px solid #2a2a26', margin: 0 }}>Items</p>
                  {order.items.map((item) => {
                    const img = item.variant?.product?.images?.[0]?.url;
                    return (
                      <div key={item.id} style={{ display: 'flex', gap: 16, padding: '16px 20px', borderBottom: '1px solid #2a2a26', alignItems: 'center' }}>
                        <div style={{ width: 60, height: 60, background: '#141410', borderRadius: 4, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                          {img ? <Image src={img} alt={item.variant?.product?.name ?? ''} fill sizes="60px" style={{ objectFit: 'cover' }} /> : null}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 14, color: '#e5e2dc', margin: '0 0 2px' }}>{item.variant?.product?.name}</p>
                          <p style={{ fontSize: 12, color: '#8b928c', margin: '0 0 4px' }}>SKU: {item.variant?.sku}</p>
                          <p style={{ fontSize: 12, color: '#8b928c', margin: 0 }}>Qty: {item.quantity}</p>
                        </div>
                        <p style={{ fontSize: 14, color: '#e5e2dc', fontWeight: 600, margin: 0 }}>
                          {formatPrice(Number(item.unitPrice) * item.quantity)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Summary + shipping */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                    <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 16px' }}>Order Total</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, color: '#e5e2dc' }}>
                      <span>Total</span><span>{formatPrice(Number(order.total))}</span>
                    </div>
                    {order.discountCode && (
                      <p style={{ fontSize: 12, color: '#abcfb8', margin: '8px 0 0' }}>
                        Discount: {order.discountCode} (−{formatPrice(Number(order.discountAmount))})
                      </p>
                    )}
                  </div>
                  <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                    <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 12px' }}>Ships To</p>
                    <p style={{ fontSize: 13, color: '#c1c8c2', margin: 0, lineHeight: 1.7 }}>
                      {order.shippingAddress?.line1}<br />
                      {order.shippingAddress?.line2 && <>{order.shippingAddress.line2}<br /></>}
                      {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
