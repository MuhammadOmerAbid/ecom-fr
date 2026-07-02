'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import useStore from '@/store/useStore';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { cart, removeFromCart, updateCartItem } = useStore();
  const [discountCode, setDiscountCode] = useState('');
  const [discountError, setDiscountError] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping - discountAmount;

  async function applyDiscount() {
    setDiscountError('');
    const res = await fetch('/api/discounts/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: discountCode, cartTotal: subtotal }),
    });
    const json = await res.json();
    if (!res.ok) { setDiscountError(json.error); return; }
    setDiscountAmount(json.data.discountAmount);
  }

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 32px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 300, color: '#e5e2dc', marginBottom: 48 }}>
            Your Cart
          </h1>

          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ color: '#8b928c', marginBottom: 24 }}>Your cart is empty.</p>
              <Link href="/shop" style={{ color: '#abcfb8', fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                Continue Shopping →
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 48, alignItems: 'start' }}>
              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: '#2a2a26' }}>
                {cart.map((item) => (
                  <div key={item.id} style={{ background: '#141410', padding: '24px', display: 'flex', gap: 20, alignItems: 'center' }}>
                    <div style={{ width: 80, height: 80, background: '#1c1c18', borderRadius: 4, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill sizes="80px" style={{ objectFit: 'cover' }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: '#1c1c18' }} />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: '#e5e2dc', fontWeight: 600, marginBottom: 2 }}>{item.name}</p>
                      {item.sub && <p style={{ color: '#8b928c', fontSize: 12, marginBottom: 4 }}>{item.sub}</p>}
                      <p style={{ color: '#8b928c', fontSize: 12 }}>{formatPrice(item.price)}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <button onClick={() => updateCartItem(item.id, item.quantity - 1)} style={{ width: 28, height: 28, background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc', borderRadius: 4, cursor: 'pointer' }}>−</button>
                      <span style={{ color: '#e5e2dc', minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateCartItem(item.id, item.quantity + 1)} style={{ width: 28, height: 28, background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc', borderRadius: 4, cursor: 'pointer' }}>+</button>
                    </div>
                    <p style={{ color: '#e5e2dc', fontWeight: 600, minWidth: 80, textAlign: 'right' }}>
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#8b928c', cursor: 'pointer', fontSize: 18 }}>×</button>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', padding: '32px', position: 'sticky', top: 120 }}>
                <h2 style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#e5e2dc', marginBottom: 24 }}>
                  Order Summary
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#c1c8c2', fontSize: 13 }}>
                    <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#c1c8c2', fontSize: 13 }}>
                    <span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#abcfb8', fontSize: 13 }}>
                      <span>Discount</span><span>− {formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div style={{ height: 1, background: '#2a2a26' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e5e2dc', fontWeight: 700, fontSize: 15 }}>
                    <span>Total</span><span>{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Discount code */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Discount code"
                      style={{ flex: 1, background: '#141410', border: '1px solid #424843', color: '#e5e2dc', padding: '10px 14px', fontSize: 13, borderRadius: 4, outline: 'none' }}
                    />
                    <button onClick={applyDiscount} style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '10px 16px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4 }}>
                      Apply
                    </button>
                  </div>
                  {discountError && <p style={{ color: '#c0392b', fontSize: 12, marginTop: 6 }}>{discountError}</p>}
                </div>

                <Link
                  href="/checkout"
                  style={{ display: 'block', background: '#abcfb8', color: '#141410', textAlign: 'center', padding: '14px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', borderRadius: 4, textDecoration: 'none' }}
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
