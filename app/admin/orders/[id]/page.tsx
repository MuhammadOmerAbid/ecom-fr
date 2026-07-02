'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Order } from '@/types';

const STATUS_COLORS: Record<string, string> = {
  PENDING: '#e6a817', PROCESSING: '#3498db', SHIPPED: '#9b59b6',
  DELIVERED: '#27ae60', CANCELLED: '#c0392b', REFUNDED: '#8b928c',
};

const NEXT_STATUS: Record<string, string[]> = {
  PENDING: ['PROCESSING', 'CANCELLED'],
  PROCESSING: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
  REFUNDED: [],
};

export default function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [tracking, setTracking] = useState('');
  const [carrier, setCarrier] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/orders/${id}`);
      if (res.ok) setOrder((await res.json()).data);
      else setError('Order not found.');
    } catch { setError('Failed to load order.'); }
    setLoading(false);
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function updateStatus(newStatus: string) {
    if (newStatus === 'SHIPPED' && !tracking) { setError('Tracking number required.'); return; }
    setUpdating(true); setError('');
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, trackingNumber: tracking || undefined, carrier: carrier || undefined }),
    });
    if (res.ok) { await load(); setTracking(''); setCarrier(''); }
    else setError((await res.json()).error ?? 'Failed');
    setUpdating(false);
  }

  async function handleRefund() {
    if (!confirm('Issue a full refund for this order?')) return;
    setUpdating(true);
    await fetch(`/api/orders/${id}/refund`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    await load();
    setUpdating(false);
  }

  const nextStatuses = order ? NEXT_STATUS[order.status] ?? [] : [];

  const inputStyle = {
    background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc',
    padding: '9px 12px', fontSize: 12, borderRadius: 4, outline: 'none',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 32px' }}>
        <Link href="/admin/orders" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Orders</Link>

        {loading && <p style={{ color: '#8b928c', fontSize: 13, marginTop: 24 }}>Loading…</p>}
        {error && <p style={{ color: '#c0392b', fontSize: 13, marginTop: 24 }}>{error}</p>}

        {order && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', margin: '20px 0 32px' }}>
              <div>
                <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '0 0 4px' }}>
                  Order #{order.id.slice(-8).toUpperCase()}
                </h1>
                <p style={{ fontSize: 12, color: '#8b928c', margin: 0 }}>Placed {formatDate(order.createdAt)}</p>
              </div>
              <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: STATUS_COLORS[order.status], border: `1px solid ${STATUS_COLORS[order.status]}`, padding: '6px 12px', borderRadius: 2 }}>
                {order.status}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
              {/* Left: items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', padding: '14px 20px', margin: 0, borderBottom: '1px solid #2a2a26' }}>Items ({order.items.length})</p>
                  {order.items.map((item) => {
                    const img = item.variant?.product?.images?.[0]?.url;
                    return (
                      <div key={item.id} style={{ display: 'flex', gap: 16, padding: '14px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
                        <div style={{ width: 56, height: 56, background: '#1c1c18', borderRadius: 4, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                          {img ? <Image src={img} alt="" fill sizes="56px" style={{ objectFit: 'cover' }} /> : null}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 13, color: '#e5e2dc', margin: '0 0 2px' }}>{item.variant?.product?.name}</p>
                          <p style={{ fontSize: 11, color: '#8b928c', margin: 0 }}>SKU: {item.variant?.sku} · Qty: {item.quantity}</p>
                        </div>
                        <p style={{ fontSize: 13, color: '#e5e2dc', fontWeight: 600 }}>{formatPrice(Number(item.unitPrice) * item.quantity)}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Actions */}
                {nextStatuses.length > 0 && (
                  <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                    <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 16px' }}>Update Status</p>
                    {nextStatuses.includes('SHIPPED') && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                        <div>
                          <label style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b928c', display: 'block', marginBottom: 6 }}>Tracking Number *</label>
                          <input value={tracking} onChange={(e) => setTracking(e.target.value)} style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} placeholder="Required for shipped" />
                        </div>
                        <div>
                          <label style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b928c', display: 'block', marginBottom: 6 }}>Carrier</label>
                          <input value={carrier} onChange={(e) => setCarrier(e.target.value)} style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }} placeholder="e.g. TCS, Leopards" />
                        </div>
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {nextStatuses.map((s) => (
                        <button key={s} onClick={() => updateStatus(s)} disabled={updating} style={{ background: s === 'CANCELLED' ? '#1c1c18' : '#abcfb8', color: s === 'CANCELLED' ? '#c0392b' : '#141410', border: `1px solid ${s === 'CANCELLED' ? '#c0392b' : 'transparent'}`, padding: '10px 20px', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, opacity: updating ? 0.6 : 1 }}>
                          {s === 'CANCELLED' ? 'Cancel Order' : `Mark ${s}`}
                        </button>
                      ))}
                      {order.status === 'DELIVERED' && (
                        <button onClick={handleRefund} disabled={updating} style={{ background: '#1c1c18', color: '#c0392b', border: '1px solid #c0392b', padding: '10px 20px', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, opacity: updating ? 0.6 : 1 }}>
                          Refund
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right: details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 12px' }}>Customer</p>
                  <p style={{ fontSize: 13, color: '#e5e2dc', margin: '0 0 4px' }}>{(order as { user?: { name?: string } }).user?.name ?? 'Guest'}</p>
                  <p style={{ fontSize: 12, color: '#8b928c', margin: 0 }}>{(order as { user?: { email?: string } }).user?.email ?? order.guestEmail}</p>
                </div>
                <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 12px' }}>Shipping Address</p>
                  <p style={{ fontSize: 13, color: '#c1c8c2', margin: 0, lineHeight: 1.7 }}>
                    {order.shippingAddress?.line1}<br />
                    {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}
                  </p>
                </div>
                {order.trackingNumber && (
                  <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                    <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 8px' }}>Tracking</p>
                    <p style={{ fontSize: 13, color: '#e5e2dc', margin: 0 }}>{order.carrier && `${order.carrier} · `}{order.trackingNumber}</p>
                  </div>
                )}
                <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, padding: '20px 24px' }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 16px' }}>Summary</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, color: '#e5e2dc' }}>
                    <span>Total</span><span>{formatPrice(Number(order.total))}</span>
                  </div>
                  {order.discountCode && (
                    <p style={{ fontSize: 11, color: '#abcfb8', margin: '8px 0 0' }}>Code: {order.discountCode} (−{formatPrice(Number(order.discountAmount))})</p>
                  )}
                  {order.stripePaymentId && (
                    <p style={{ fontSize: 10, color: '#424843', fontFamily: 'monospace', margin: '8px 0 0' }}>{order.stripePaymentId}</p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
