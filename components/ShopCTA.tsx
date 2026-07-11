'use client';

import Link from 'next/link';

const PREVIEW_ITEMS = [
  {
    label: 'Velvet Cushions',
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80',
    price: 'From PKR 1,800',
  },
  {
    label: 'Linen Throws',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',
    price: 'From PKR 3,200',
  },
  {
    label: 'Marble Trays',
    img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80',
    price: 'From PKR 5,800',
  },
  {
    label: 'Rattan Pendants',
    img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80',
    price: 'From PKR 8,900',
  },
];

export default function ShopCTA() {
  return (
    <section
      style={{
        background: '#1c1c18',
        padding: '120px 80px',
        overflow: 'hidden',
      }}
      className="shop-cta-section"
    >
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        {/* Heading row */}
        <div
          data-reveal
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 32,
            marginBottom: 64,
          }}
        >
          <div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '.16em',
                textTransform: 'uppercase',
                color: '#abcfb8',
                display: 'block',
                marginBottom: 16,
              }}
            >
              The Full Collection
            </span>
            <h2
              style={{
                fontFamily: "'Comfortaa', cursive",
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: '-.02em',
                lineHeight: 1.12,
                margin: 0,
                color: '#e5e2dc',
              }}
              className="cta-h2"
            >
              200+ Pieces.<br />One Destination.
            </h2>
          </div>

          <Link
            href="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '18px 44px',
              background: '#abcfb8',
              color: '#163627',
              borderRadius: 9999,
              fontSize: 15,
              fontWeight: 700,
              textDecoration: 'none',
              letterSpacing: '.04em',
              transition: 'transform .25s, box-shadow .25s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 18px 40px rgba(0,0,0,.35)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'none';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            Browse the Shop
            <span className="ms" style={{ fontSize: 22 }}>arrow_forward</span>
          </Link>
        </div>

        {/* Preview cards */}
        <div
          data-reveal
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 20,
          }}
          className="cta-grid"
        >
          {PREVIEW_ITEMS.map((item, i) => (
            <Link
              key={item.label}
              href="/shop"
              className="cta-card bzoom-parent"
              style={{
                display: 'block',
                textDecoration: 'none',
                borderRadius: 20,
                overflow: 'hidden',
                position: 'relative',
                aspectRatio: '3/4',
              }}
            >
              <div
                className="bzoom"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url('${item.img}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform .7s cubic-bezier(.22,1,.36,1)',
                }}
              />
              {/* gradient overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,12,9,.75) 0%, transparent 55%)',
                }}
              />
              {/* label */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: 22,
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#e5e2dc',
                    margin: '0 0 4px',
                    fontFamily: "'Comfortaa', cursive",
                  }}
                >
                  {item.label}
                </p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', margin: 0, fontFamily: "'Geist Mono', monospace" }}>
                  {item.price}
                </p>
              </div>
              {/* delay shimmer on index */}
              <style>{`.cta-card:nth-child(${i + 1}) .bzoom { transition-delay: ${i * 30}ms; }`}</style>
            </Link>
          ))}
        </div>

        {/* Bottom mobile CTA */}
        <div
          data-reveal
          style={{ textAlign: 'center', marginTop: 48 }}
          className="cta-mobile-btn"
        >
          <Link
            href="/shop"
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              padding: '16px 36px',
              background: '#abcfb8',
              color: '#163627',
              borderRadius: 9999,
              fontSize: 14,
              fontWeight: 700,
              textDecoration: 'none',
            }}
            className="cta-mobile-link"
          >
            Browse the Shop
            <span className="ms" style={{ fontSize: 20 }}>arrow_forward</span>
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .shop-cta-section { padding: 72px 20px !important; }
          .cta-h2 { font-size: 30px !important; }
          .cta-grid { grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
          .cta-mobile-link { display: inline-flex !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .shop-cta-section { padding: 120px 40px !important; }
          .cta-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
