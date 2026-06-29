'use client';

import { useEffect, useRef } from 'react';

export default function Craftsmanship() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }); },
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ display: 'flex', background: '#1c1c18', minHeight: 620 }}
      className="craft-wrap"
    >
      <div
        data-reveal
        className="craft-text"
        style={{ width: '50%', padding: '90px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#abcfb8' }}>
          Our Philosophy
        </span>
        <h2
          style={{ fontFamily: "'Comfortaa', cursive", fontSize: 44, fontWeight: 700, letterSpacing: '-.02em', lineHeight: 1.12, margin: '22px 0 24px' }}
          className="h2-resp"
        >
          Sustainable Craftsmanship
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.7, color: '#c1c8c2', margin: '0 0 24px' }}>
          We believe in the longevity of objects. Every piece at LuminaDecor is sourced from sustainable forests and produced using ethical methods that honor the artisan and the earth.
        </p>
        <p style={{ fontSize: 18, lineHeight: 1.7, color: '#c1c8c2', margin: '0 0 40px' }}>
          Our materials are chosen for their ability to age beautifully, ensuring your home remains a testament to quality for generations.
        </p>
        <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 34, fontWeight: 600, color: '#abcfb8', fontFamily: "'Geist Mono', monospace" }}>100%</div>
            <div style={{ fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: '#c1c8c2', marginTop: 6 }}>Recycled Packaging</div>
          </div>
          <div>
            <div style={{ fontSize: 34, fontWeight: 600, color: '#abcfb8' }}>Artisan</div>
            <div style={{ fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: '#c1c8c2', marginTop: 6 }}>Direct Partnership</div>
          </div>
        </div>
      </div>

      <div
        className="craft-img"
        style={{ position: 'relative', width: '50%' }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB1WCDtlbTY7jYonJUM3jX6C_IZWylIXzgxPE8_ntk1B_EinspxO7UuREWmTevKLxMqD4wdc6W0I-kG5OrvPmucrysj6h6eKj4EPA2KlN0ysGTDmBS2tlfvB_ux52IGHU29SNB3va7278tx7P-enYaPHaIRaZ1Cy93E5_Zgby7ymIvOU-9ZPHLEdg29Ll214_0kjLWJJRkIiqd2nAVgi4-dWAhiRmHousnNY9LuMM2bJicAY9j2aANbyOoS2jjQVHxps_yY1pWH94Fp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <style>{`
        @media (max-width: 767px) {
          .craft-wrap { flex-direction: column !important; min-height: auto !important; }
          .craft-text { width: 100% !important; padding: 64px 20px !important; }
          .craft-img { width: 100% !important; min-height: 320px !important; }
          .h2-resp { font-size: 30px !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .craft-text { padding: 90px 40px !important; }
        }
      `}</style>
    </section>
  );
}
