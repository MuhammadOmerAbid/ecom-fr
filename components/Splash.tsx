'use client';

interface SplashProps {
  visible: boolean;
}

export default function Splash({ visible }: SplashProps) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: '#141410',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity .9s ease, visibility .9s ease',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDtxv3D9dHN3lALehucYj1eCA96n6iI77fNAK_98zmknGL5caVzo5ze-QOU0EPukLURFD-AoQfmGae9UTXtS2hejgkZu8MzSnUYJLD5_B1aYS84rtXQR33wwlsYK-6pZQ5d0Br2uCCBdy83xpbpcw25cNyI3sUyPkbgGRoKeVoaUWwlSBLRZdY5N0yGzEOXt5-FD7SMipjGNbQLJB8k7O5oX4s1KKbFv0QsCBuOAWoFM89kMi4LItdSRPLUvx_ZGagGbG0L3uwFcfDU')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
        }}
      />
      <div
        className="animate-amb"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 45%, rgba(171,207,184,.14) 0%, transparent 60%)',
        }}
      />
      <div className="animate-lux-fade" style={{ position: 'relative', textAlign: 'center' }}>
        <div
          style={{
            width: 64,
            height: 64,
            margin: '0 auto 26px',
            border: '1px solid rgba(171,207,184,.35)',
            borderRadius: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(6px)',
          }}
        >
          <span className="ms" style={{ color: '#abcfb8', fontSize: 34, fontVariationSettings: "'wght' 200" }}>
            light
          </span>
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: '-.035em',
            color: '#e5e2dc',
          }}
        >
          LuminaDecor
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: 'var(--font-accent)',
            fontSize: 18,
            fontStyle: 'italic',
            fontWeight: 600,
            letterSpacing: '.03em',
            color: 'rgba(171,207,184,.6)',
          }}
        >
          Architecture of Atmosphere
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 64,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 240,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            width: '100%',
            height: 1,
            background: 'rgba(66,72,67,.4)',
            borderRadius: 9999,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            className="animate-prog"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              background: '#abcfb8',
              boxShadow: '0 0 8px rgba(171,207,184,.6)',
            }}
          />
        </div>
        <div style={{ fontSize: 11, letterSpacing: '.12em', color: 'rgba(229,226,220,.4)' }}>
          © 2024 LuminaDecor · Elevated Living
        </div>
      </div>
    </div>
  );
}
