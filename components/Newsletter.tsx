'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section
      id="contact"
      style={{ padding: '120px 80px', background: '#0e0e0b' }}
      className="newsletter-section"
    >
      <div
        data-reveal
        style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}
      >
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#abcfb8' }}>
          The Lumina Journal
        </span>
        <h2
          style={{ fontFamily: "'Comfortaa', cursive", fontSize: 44, fontWeight: 700, letterSpacing: '-.02em', lineHeight: 1.12, margin: '18px 0 16px' }}
          className="h2-resp"
        >
          Designed for the refined home
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: '#c1c8c2', margin: '0 0 36px' }}>
          Exclusive access to new collection drops, designer interviews, and interior inspiration — delivered with intention.
        </p>

        {submitted ? (
          <div
            style={{
              padding: '20px 32px',
              background: 'rgba(171,207,184,.12)',
              border: '1px solid rgba(171,207,184,.3)',
              borderRadius: 9999,
              color: '#abcfb8',
              fontWeight: 600,
              fontSize: 15,
              animation: 'fadeUp .5s both',
            }}
          >
            Welcome to The Lumina Journal ✓
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', gap: 14, maxWidth: 480, margin: '0 auto' }}
            className="news-form"
          >
            <input
              type="email"
              required
              placeholder="email@example.com"
              style={{
                flex: 1,
                background: '#20201c',
                border: '1px solid #424843',
                borderRadius: 9999,
                padding: '16px 24px',
                color: '#e5e2dc',
                fontSize: 15,
                fontFamily: "'Montserrat', sans-serif",
                outline: 'none',
                transition: 'border-color .2s',
              }}
              onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#abcfb8'; }}
              onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#424843'; }}
            />
            <button
              type="submit"
              style={{
                background: '#abcfb8',
                color: '#163627',
                border: 'none',
                padding: '16px 34px',
                borderRadius: 9999,
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'transform .2s, opacity .2s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '.9'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
            >
              Subscribe
            </button>
          </form>
        )}
        <p style={{ marginTop: 18, fontSize: 12, letterSpacing: '.04em', color: '#8b928c' }}>
          Privacy is a luxury. We respect yours.
        </p>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .newsletter-section { padding: 72px 20px !important; }
          .h2-resp { font-size: 30px !important; }
          .news-form { flex-direction: column !important; }
        }
      `}</style>
    </section>
  );
}
