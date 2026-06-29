'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

const COLLECTIONS = [
  {
    title: 'Living Room',
    sub: 'Sofas, cushions & decorative accents.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2wGBLLBUJwm_Ye-xQfGL92c5tUqjodgv_hcTfgat2Pd-bhlekNqjr9eGAYIHEVd4bGpWAGv4KJ1nxzMl_clggfu8u2jsKxLNF-z-U853NgTmVawCZNz8cuerlhZmTy4lQ0wNUuJAgjEAIUNLWMA59Fx3_Q46-L4Ltu2rEFTcnkRZhKxlc47lVNVV0Nyswagw2PMP6uNA-7Wlpm2mJfD-KeCdYZLHekXnIj--Bg1gtt2ZpWxMUaqopbB35FdCggd5QRzxPRVlRrE8p',
    href: '/shop/living-room',
    main: true,
  },
  {
    title: 'Bedroom',
    sub: 'Bedding, throws & nightstand essentials.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqwOAyig6knDwq7kg9FUg1eY-n0zEQj8BHsgxDA_LzsPXH4d-pXZem6F4G1hcHGg2RznfSo6fE5CjHpYnipA96mvfqd_GQ2NIZgq6QEzUaiHO439ZHOLH9sg4R4PwFfnAqjgiWiPmB7Yh1Dnz1DBk0bxrSJFPSysMZ1fcTRHf09fdrZydiAGBZ5gFjNZaCRBrLhwJZQRVkd5Zu0-8YsFsu_oe5VLrbUaqiQEnIkQqaH6rnoJkeIkrq0nTPAibxO57jI0Aw2nvU56WR',
    href: '/shop/bedroom',
    main: false,
  },
  {
    title: 'Lighting',
    sub: 'Pendants, lamps & ambience.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLD8SqBTBhgy-hBs0F_f5ARQpStPX3NCLPEpSYe9Bp_jogYiUQnSCeHz0vXPXJDu1K-fMkcO3kaP0NOPdNLpzhPpR7UhLdNla9pBJJ9NVufk7TBUIssIsTodYrKa3WZU3ADpkRserSUcN1u3yO9UHCmc0q-5xVaVcMpXj384ywZf5I3frwIseT1IDW7Hv-xSERy-Y-YAskYo5Wu_6hgoarzXFsAnZngzlSJogoIdJbsA877X5N5I2ZkXh4tPxFoMWwMT0qLXqtFHzH',
    href: '/shop/lighting',
    main: false,
  },
];

export default function Collections() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      style={{ maxWidth: 1440, margin: '0 auto', padding: '120px 80px' }}
      className="collections-section"
    >
      <div
        data-reveal
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, marginBottom: 56 }}
      >
        <div style={{ maxWidth: 560 }}>
          <h2
            style={{
              fontFamily: "'Comfortaa', cursive",
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: '-.02em',
              lineHeight: 1.12,
              margin: 0,
            }}
            className="h2-resp"
          >
            Curated Collections
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: '#c1c8c2', margin: '14px 0 0' }}>
            Systematic beauty and functional elegance, designed to transform your environment into a sanctuary of precision and calm.
          </p>
        </div>
        <Link href="/shop" style={{ color: '#abcfb8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', whiteSpace: 'nowrap' }}>
          Explore All <span className="ms" style={{ fontSize: 20 }}>arrow_forward</span>
        </Link>
      </div>

      {/* Bento grid */}
      <div
        style={{
          display: 'grid',
          gap: 24,
          gridTemplateColumns: 'repeat(12, 1fr)',
          gridTemplateRows: 'repeat(2, 300px)',
        }}
        className="bento-grid"
      >
        {COLLECTIONS.map((col, i) => (
          <Link
            key={col.title}
            href={col.href}
            data-reveal
            className={`bzoom-parent ${col.main ? 'bento-main' : 'bento-side'}`}
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 24,
              cursor: 'pointer',
              gridColumn: col.main ? 'span 7' : 'span 5',
              gridRow: col.main ? 'span 2' : 'span 1',
              textDecoration: 'none',
              display: 'block',
            }}
          >
            <div
              className="bzoom"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url('${col.img}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(10,12,9,.7), transparent 55%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 0, left: 0, padding: col.main ? 32 : 28 }}>
              <h3 style={{ fontSize: col.main ? 24 : 22, fontWeight: 600, color: '#fff', margin: '0 0 8px' }}>
                {col.title}
              </h3>
              {col.sub && <p style={{ fontSize: 15, color: 'rgba(255,255,255,.8)', margin: 0 }}>{col.sub}</p>}
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          .collections-section { padding: 72px 20px !important; }
          .h2-resp { font-size: 30px !important; }
          .bento-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: unset !important;
          }
          .bento-main { grid-column: span 1 !important; grid-row: span 1 !important; height: 340px; }
          .bento-side { grid-column: span 1 !important; grid-row: span 1 !important; height: 240px; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .collections-section { padding: 120px 40px !important; }
        }
      `}</style>
    </section>
  );
}
