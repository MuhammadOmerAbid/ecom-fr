'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import useStore from '@/store/useStore';
import { formatPrice } from '@/lib/utils';

type Step = 'shipping' | 'review' | 'payment';

interface ShippingData {
  name: string; email: string; phone: string;
  line1: string; line2: string; city: string; state: string; postalCode: string;
}

const EMPTY_SHIPPING: ShippingData = {
  name: '', email: '', phone: '',
  line1: '', line2: '', city: '', state: '', postalCode: '',
};

const inputStyle = {
  width: '100%', background: '#1c1c18', border: '1px solid #424843',
  color: '#e5e2dc', padding: '12px 16px', fontSize: 14, borderRadius: 4,
  outline: 'none', boxSizing: 'border-box' as const,
};

const labelStyle = { fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: '#8b928c', display: 'block', marginBottom: 6 };

export default function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const router = useRouter();
  const [step, setStep] = useState<Step>('shipping');
  const [shipping, setShipping] = useState<ShippingData>(EMPTY_SHIPPING);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shippingCost;

  function updateField(field: keyof ShippingData, value: string) {
    setShipping((prev) => ({ ...prev, [field]: value }));
  }

  async function placeOrder() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/checkout/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartId: 'guest', shipping }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? 'Payment failed'); setLoading(false); return; }
      // In production, confirm payment with Stripe Elements using json.clientSecret
      clearCart();
      router.push('/account/orders?success=1');
    } catch {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }

  const steps: Step[] = ['shipping', 'review', 'payment'];
  const stepLabels = ['Shipping', 'Review', 'Payment'];

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 32px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 300, color: '#e5e2dc', marginBottom: 40 }}>
            Checkout
          </h1>

          {/* Step indicator */}
          <div style={{ display: 'flex', gap: 0, marginBottom: 48 }}>
            {steps.map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                <button
                  onClick={() => step !== 'shipping' && setStep(s)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}
                >
                  <span style={{
                    width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: s === step ? '#abcfb8' : '#2a2a26',
                    color: s === step ? '#141410' : '#8b928c',
                    fontSize: 12, fontWeight: 700,
                  }}>{i + 1}</span>
                  <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: s === step ? '#abcfb8' : '#8b928c' }}>
                    {stepLabels[i]}
                  </span>
                </button>
                {i < steps.length - 1 && (
                  <div style={{ width: 32, height: 1, background: '#2a2a26', margin: '0 12px' }} />
                )}
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 48, alignItems: 'start' }}>
            <div>
              {step === 'shipping' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: '#e5e2dc', margin: '0 0 8px' }}>Shipping Address</h2>
                  {(['name', 'email', 'phone'] as const).map((f) => (
                    <div key={f}>
                      <label style={labelStyle}>{f}</label>
                      <input value={shipping[f]} onChange={(e) => updateField(f, e.target.value)} style={inputStyle} />
                    </div>
                  ))}
                  <div>
                    <label style={labelStyle}>Address Line 1</label>
                    <input value={shipping.line1} onChange={(e) => updateField('line1', e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Address Line 2 (optional)</label>
                    <input value={shipping.line2} onChange={(e) => updateField('line2', e.target.value)} style={inputStyle} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px', gap: 12 }}>
                    {(['city', 'state', 'postalCode'] as const).map((f) => (
                      <div key={f}>
                        <label style={labelStyle}>{f === 'postalCode' ? 'Postal Code' : f}</label>
                        <input value={shipping[f]} onChange={(e) => updateField(f, e.target.value)} style={inputStyle} />
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep('review')}
                    style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '14px 32px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, marginTop: 8 }}
                  >
                    Continue to Review
                  </button>
                </div>
              )}

              {step === 'review' && (
                <div>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: '#e5e2dc', marginBottom: 24 }}>Review Your Order</h2>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid #2a2a26', color: '#c1c8c2', fontSize: 14 }}>
                      <span>{item.name} × {item.quantity}</span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  <button
                    onClick={() => setStep('payment')}
                    style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '14px 32px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, marginTop: 28 }}
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {step === 'payment' && (
                <div>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: '#e5e2dc', marginBottom: 8 }}>Payment</h2>
                  <p style={{ fontSize: 13, color: '#8b928c', marginBottom: 28 }}>
                    Payment is processed securely via Stripe. Card details are never stored on our servers.
                  </p>
                  {/* Stripe Elements mount point — in production integrate @stripe/stripe-js here */}
                  <div style={{ background: '#1c1c18', border: '1px solid #424843', borderRadius: 4, padding: '20px', marginBottom: 20, color: '#8b928c', fontSize: 13, textAlign: 'center' }}>
                    Stripe Elements will mount here
                  </div>
                  {error && <p style={{ color: '#c0392b', fontSize: 13, marginBottom: 12 }}>{error}</p>}
                  <button
                    onClick={placeOrder}
                    disabled={loading}
                    style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '14px 32px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, opacity: loading ? 0.6 : 1 }}
                  >
                    {loading ? 'Processing...' : `Pay ${formatPrice(total)}`}
                  </button>
                </div>
              )}
            </div>

            {/* Order summary sidebar */}
            <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', padding: '24px', position: 'sticky', top: 120 }}>
              <h3 style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8b928c', marginBottom: 20 }}>Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#c1c8c2' }}>
                  <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#c1c8c2' }}>
                  <span>Shipping</span><span>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span>
                </div>
                <div style={{ height: 1, background: '#2a2a26', margin: '4px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, color: '#e5e2dc' }}>
                  <span>Total</span><span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
