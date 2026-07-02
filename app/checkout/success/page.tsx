'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 560, padding: '0 32px', textAlign: 'center' }}>
          {/* Check mark */}
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#1c1c18', border: '2px solid #abcfb8', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#abcfb8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <p style={{ fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#abcfb8', marginBottom: 12 }}>
            Order Confirmed
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 300, color: '#e5e2dc', margin: '0 0 16px' }}>
            Thank you for your purchase
          </h1>
          <p style={{ fontSize: 14, color: '#8b928c', lineHeight: 1.7, marginBottom: 8 }}>
            We&apos;ve received your order and are preparing it with care. You&apos;ll receive a confirmation email shortly.
          </p>

          {orderId && (
            <p style={{ fontSize: 12, color: '#424843', fontFamily: 'monospace', marginBottom: 40 }}>
              Order #{orderId.slice(-8).toUpperCase()}
            </p>
          )}

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/account/orders"
              style={{ background: '#abcfb8', color: '#141410', textDecoration: 'none', padding: '13px 28px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', borderRadius: 4 }}
            >
              View Orders
            </Link>
            <Link
              href="/shop"
              style={{ background: 'none', color: '#c1c8c2', textDecoration: 'none', padding: '13px 28px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', borderRadius: 4, border: '1px solid #424843' }}
            >
              Continue Shopping
            </Link>
          </div>

          <p style={{ fontSize: 12, color: '#424843', marginTop: 48, lineHeight: 1.6 }}>
            Estimated delivery: 3–5 business days.<br />
            Need help?{' '}
            <a href="mailto:support@luminadecor.com" style={{ color: '#abcfb8', textDecoration: 'none' }}>
              Contact us
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
