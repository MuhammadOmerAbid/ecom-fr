'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useStore from '@/store/useStore';

const THUMBNAILS = [
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU6AzU9-0LZBGh23kQ_KK1CYoGOQgvRIxJJloYw5KzWetjhqWOXg6bCq4N30LF-q4ILp6D5NjxuYIqcFtOSM-fE8b-4c3jB-ITGRe4AgJS5mdrWgJuo0mJIYqLaY-9-ffocl8royFq29HNcHGhXByRSfmgUkmuJG41WPn6nSF3xgdySgxxmB6jVOaMeOkwGiajBkgFv8bQGzu0zfq0NlSy8HlfUWgmJWOpfdvledigtMST_SpGVhfwVIOzyTz-AQM4jZdQOdy1CUeb', alt: 'Green velvet chair' },
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGUohnuZvKIDyDphKjR-bXas9FsdNB12W3qqxE6NnBP1ov6pBjXuFyxVqFKGXPg-A4WJ9tjc292KCzyskHKbXpYdZnrROIIIDlaJ1ua0UhWjQrdCmD5k7MmaHiRkv0EwVnJlM5cr7h6UVD-drTxpn22qXSrRdOclK6S8TN-bHnew3BwQNGYemORrtVbZmOuGQg0XtcX0YXWhLEfPOeWC1_g09Lr7A2_5DbvJfrCFgUF_LXdxCMYQ6_-3nk4V1wCv8dGx5ur3RdlD_8', alt: 'Orange sofa' },
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWQQPWKT7QurmuVeuxGK7mn6207Qzj1mS0quvKfJRnbe5kRYRSVC_dwSZXMeJxgYxRzethH1XHKUK07BCW4cKk4FbGEEWvnWyGNim3QpKeooCTVd91B22sZbE8317kQK2KjaWLnccB4nS785_fQJ_giD24GtTeh7tcRn_Cctz2ZZps0H-JYT_I71iqf9zbQ8yTz4JkxSbNxkwZpMMj-KQV74dOtp_A6s5_BVBKIR_ZZmSV8cll6Nw7YLvV4R7HFgvifA-8_yXwIn_z', alt: 'Oak table' },
];

export default function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);
  const addToCart = useStore((s) => s.addToCart);

  useEffect(() => {
    const onMove = (ev: MouseEvent) => {
      if (!glowRef.current) return;
      const x = ev.clientX / window.innerWidth - 0.5;
      const y = ev.clientY / window.innerHeight - 0.5;
      glowRef.current.style.transform = `translate(${x * 60}px, ${y * 60}px)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const categories = [
    { label: 'Living Room', href: '/shop/living-room' },
    { label: 'Bedroom', href: '/shop/bedroom' },
    { label: 'Dining', href: '/shop/dining' },
    { label: 'Lighting', href: '/shop/lighting' },
  ];

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        minHeight: '100vh',
        background:
          'radial-gradient(120% 95% at 10% 6%, #3a7253 0%, rgba(58,114,83,0) 50%), radial-gradient(120% 110% at 95% 98%, #0c2417 0%, rgba(12,36,23,0) 58%), linear-gradient(155deg, #0d2216 0%, #1b4530 46%, #2b5841 100%)',
      }}
      className="hero-section"
    >
      {/* Left */}
      <div className="hero-left" style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 54, padding: '140px 80px 60px' }}>
        <div
          ref={glowRef}
          style={{
            position: 'absolute',
            top: '18%',
            left: -80,
            width: 420,
            height: 420,
            background: '#abcfb8',
            opacity: 0.1,
            borderRadius: 9999,
            filter: 'blur(120px)',
            pointerEvents: 'none',
            transition: 'transform .1s linear',
          }}
        />
        <div style={{ position: 'relative', maxWidth: 560 }}>
          <div className="animate-rev-up" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
            <span className="ms" style={{ color: '#abcfb8', fontSize: 20, fontVariationSettings: "'FILL' 1" }}>chair</span>
            <span style={{ fontFamily: 'var(--font-accent)', fontSize: 18, fontStyle: 'italic', fontWeight: 600, letterSpacing: '.03em', color: '#abcfb8' }}>Exclusive Artisan Collection</span>
          </div>
          <h1
            className="animate-rev-up delay-100"
            style={{ fontFamily: 'var(--font-display)', fontSize: 74, lineHeight: 1.04, letterSpacing: '-.035em', fontWeight: 700, margin: 0 }}
          >
            <span style={{ color: '#9fb3a6', fontWeight: 400 }}>Make Space for</span><br />
            <span style={{ color: '#f1efe9', fontWeight: 700, textShadow: '0 0 28px rgba(171,207,184,.28)' }}>Something Better</span>
          </h1>
          <p
            className="animate-rev-up delay-200"
            style={{ fontSize: 18, lineHeight: 1.6, color: '#c1c8c2', maxWidth: 440, margin: '26px 0 38px' }}
          >
            Redefine your interior with our exclusive artisan collection. Every piece is handcrafted for the modern sanctuary.
          </p>
          <div className="animate-rev-up delay-300" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link
              href="/shop"
              style={{ padding: '16px 38px', background: '#e5e2dc', color: '#1a3a2a', borderRadius: 9999, fontSize: 15, fontWeight: 700, textDecoration: 'none', display: 'inline-block', transition: 'transform .25s, box-shadow .25s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 14px 34px rgba(0,0,0,.35)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
            >
              Shop Now
            </Link>
            <Link
              href="/shop"
              style={{ padding: '16px 38px', background: 'transparent', color: '#e5e2dc', border: '1px solid rgba(229,226,220,.35)', borderRadius: 9999, fontSize: 15, fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}
            >
              View Collections
            </Link>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="animate-rev-up delay-400" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {THUMBNAILS.map((t, i) => (
            <div
              key={i}
              style={{
                width: 60,
                height: 60,
                borderRadius: 9999,
                border: i === 0 ? '2px solid #abcfb8' : '2px solid transparent',
                overflow: 'hidden',
                cursor: 'pointer',
                opacity: i === 0 ? 1 : 0.6,
                transition: 'opacity .3s, transform .3s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'; (e.currentTarget as HTMLElement).style.opacity = '1'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLElement).style.opacity = i === 0 ? '1' : '0.6'; }}
            >
              <Image src={t.src} alt={t.alt} width={60} height={60} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 8 }}>
            <span style={{ fontWeight: 700, color: '#e5e2dc' }}>12+ More</span>
            <span style={{ fontSize: 12, color: '#c1c8c2' }}>New Arrivals</span>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="hero-right" style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '92px 80px 56px' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: 450, height: 540 }}>
          {/* glow */}
          <div
            className="animate-glow-in"
            style={{
              position: 'absolute',
              left: '50%',
              top: '34%',
              transform: 'translate(-50%,-50%)',
              width: 440,
              height: 440,
              borderRadius: 9999,
              background: 'radial-gradient(circle, rgba(171,207,184,.34) 0%, rgba(171,207,184,0) 66%)',
              zIndex: 0,
            }}
          />
          {/* shadow */}
          <div
            className="animate-shadow-in"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 172,
              transform: 'translateX(-50%)',
              width: '56%',
              height: 32,
              background: 'radial-gradient(ellipse at center, rgba(5,12,8,.6) 0%, rgba(5,12,8,0) 70%)',
              filter: 'blur(7px)',
              zIndex: 2,
            }}
          />
          {/* chair */}
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaOUUWQnThOvcNfppaRWdS01-jTdO8653EgEciHCldudYblW6r2whIrodP6R60KY1soj4MZfSQQEoKYGuXA5cLELo_G4oEbpL-piPB4g5OfoGUb6ZB4pDoJeoIvnGQ2OhOKIWWcYTviqXYPA3AcfIb3bzy_w-PPf4_AasOGaM6Va930K6vpOEBH8ELMQapePp9uCaTbiWx8QuADr0iT9A3Ujsz311uioNugnHDg_cEIUYsHbzyObKBHYP4eGXVfmPLoKwCqbzuiGjR"
            alt="Orris Chair in emerald velvet"
            width={378}
            height={480}
            className="animate-chair-rise"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 186,
              transform: 'translateX(-50%)',
              width: '84%',
              height: 'auto',
              zIndex: 3,
              filter: 'drop-shadow(0 34px 42px rgba(0,0,0,.55))',
            }}
          />
          {/* badge */}
          <div
            className="animate-fade-up delay-1000"
            style={{
              position: 'absolute',
              top: '30%',
              right: '-2%',
              zIndex: 4,
              background: '#0f0f0b',
              color: '#e5e2dc',
              padding: '8px 15px',
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '.1em',
              boxShadow: '0 10px 24px rgba(0,0,0,.4)',
            }}
          >
            -5% OFF
          </div>
          {/* product card */}
          <div
            className="animate-card-up"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 224,
              background: '#fbfaf7',
              borderRadius: 30,
              boxShadow: '0 36px 80px rgba(6,18,11,.5)',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: 24,
            }}
          >
            <div className="animate-fade-up delay-750" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, letterSpacing: '-.035em', color: '#141410', margin: '0 0 4px', lineHeight: 1.1 }}>
                  Orris Chair
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="ms ms-fill" style={{ color: '#e0a82e', fontSize: 15 }}>star</span>
                  ))}
                  <span style={{ fontSize: 12, color: 'rgba(20,20,16,.55)', marginLeft: 6, fontFamily: 'var(--font-mono)' }}>(124)</span>
                </div>
              </div>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#141410', fontFamily: 'var(--font-mono)' }}>$320</span>
            </div>
            <div className="animate-fade-up delay-900" style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <button
                onClick={() => addToCart({ id: 'orris-chair', name: 'Orris Chair', price: 320, image: '', quantity: 1, maxQty: 10 })}
                style={{
                  flex: 1,
                  background: '#1a3a2a',
                  color: '#e5e2dc',
                  border: 'none',
                  padding: 15,
                  borderRadius: 9999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'background .25s, transform .2s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#255235'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#1a3a2a'; }}
              >
                <span className="ms" style={{ fontSize: 20 }}>shopping_bag</span>Add to Cart
              </button>
              <button
                aria-label="Save"
                style={{
                  width: 52,
                  height: 52,
                  flex: 'none',
                  border: '1px solid rgba(26,58,42,.2)',
                  background: '#fff',
                  borderRadius: 9999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#1a3a2a',
                  cursor: 'pointer',
                  transition: 'background .25s, transform .2s',
                }}
              >
                <span className="ms" style={{ fontSize: 22 }}>favorite</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, maxWidth: 460 }} className="animate-fade-up delay-1100">
          {categories.map((cat, i) => (
            <Link
              key={cat.href}
              href={cat.href}
              style={{ padding: '9px 22px', background: i === 0 ? 'rgba(229,226,220,.12)' : 'transparent', color: i === 0 ? '#e5e2dc' : '#c1c8c2', border: i === 0 ? '1px solid rgba(229,226,220,.2)' : '1px solid rgba(229,226,220,.14)', borderRadius: 9999, fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'inline-block', transition: 'background .2s' }}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .hero-section { flex-direction: column !important; min-height: auto !important; }
          .hero-left { padding: 116px 20px 16px !important; }
          .hero-right { padding: 4px 20px 72px !important; }
          .hero-left h1 { font-size: 40px !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .hero-left { padding: 140px 40px 60px !important; }
          .hero-right { padding: 92px 40px 56px !important; }
          .hero-left h1 { font-size: 56px !important; }
        }
      `}</style>
    </section>
  );
}
