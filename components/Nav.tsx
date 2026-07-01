'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useStore from '@/store/useStore';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/shop' },
  { label: 'About', href: '/#about' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = useStore((s) => s.cart.reduce((sum, item) => sum + item.quantity, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', justifyContent: 'center',
          padding: '18px 80px 0', pointerEvents: 'none',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto', width: '100%', maxWidth: 1180,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 12px 10px 26px', borderRadius: 9999,
            transition: 'background .4s ease, box-shadow .4s ease, border-color .4s ease',
            background: scrolled ? 'rgba(20,20,16,.82)' : 'rgba(20,20,16,.36)',
            backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)',
            border: scrolled ? '1px solid rgba(229,226,220,.14)' : '1px solid rgba(229,226,220,.08)',
            boxShadow: scrolled ? '0 14px 44px rgba(0,0,0,.4)' : 'none',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, letterSpacing: '-.035em', color: '#e5e2dc', textDecoration: 'none' }}>
            LuminaDecor
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: 2, alignItems: 'center' }} className="nav-links-desktop">
            {NAV_LINKS.map((l) => {
              const isActive = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  style={{
                    fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase',
                    textDecoration: 'none', padding: '8px 14px', borderRadius: 9999,
                    color: isActive ? '#141410' : '#c1c8c2',
                    background: isActive ? '#abcfb8' : 'transparent',
                    transition: 'color .25s, background .25s',
                  }}
                  onMouseEnter={(e) => { if (!isActive) { (e.currentTarget as HTMLElement).style.color = '#e5e2dc'; (e.currentTarget as HTMLElement).style.background = 'rgba(229,226,220,.08)'; } }}
                  onMouseLeave={(e) => { if (!isActive) { (e.currentTarget as HTMLElement).style.color = '#c1c8c2'; (e.currentTarget as HTMLElement).style.background = 'transparent'; } }}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          {/* Right icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Search */}
            <Link
              href="/shop"
              aria-label="Search"
              style={{ width: 40, height: 40, borderRadius: 9999, background: 'rgba(229,226,220,.06)', border: '1px solid rgba(229,226,220,.1)', color: '#e5e2dc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <span className="ms" style={{ fontSize: 20 }}>search</span>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label="Cart"
              style={{ position: 'relative', width: 40, height: 40, borderRadius: 9999, background: 'rgba(229,226,220,.06)', border: '1px solid rgba(229,226,220,.1)', color: '#e5e2dc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <span className="ms" style={{ fontSize: 21 }}>shopping_bag</span>
              {cartCount > 0 && (
                <span style={{ position: 'absolute', top: -3, right: -3, background: '#abcfb8', color: '#141410', fontSize: 9, fontWeight: 700, minWidth: 16, height: 16, borderRadius: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '2px solid #141410' }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Account */}
            <Link
              href="/account"
              aria-label="Account"
              style={{ width: 40, height: 40, borderRadius: 9999, background: 'rgba(229,226,220,.06)', border: '1px solid rgba(229,226,220,.1)', color: '#e5e2dc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <span className="ms" style={{ fontSize: 22 }}>person</span>
            </Link>

            {/* Hamburger (mobile) */}
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="hamburger"
              style={{ width: 40, height: 40, borderRadius: 9999, background: 'rgba(229,226,220,.06)', border: '1px solid rgba(229,226,220,.1)', display: 'none', alignItems: 'center', justifyContent: 'center', color: '#e5e2dc', cursor: 'pointer' }}
            >
              <span className="ms" style={{ fontSize: 24 }}>{menuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile scrim */}
      <div
        onClick={() => setMenuOpen(false)}
        style={{ position: 'fixed', inset: 0, zIndex: 85, background: 'rgba(8,10,7,.6)', backdropFilter: 'blur(2px)', transition: 'opacity .4s, visibility .4s', opacity: menuOpen ? 1 : 0, visibility: menuOpen ? 'visible' : 'hidden' }}
      />

      {/* Mobile drawer */}
      <div
        style={{ position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 90, width: '82%', maxWidth: 340, background: '#16160f', borderLeft: '1px solid #2a2a26', display: 'flex', flexDirection: 'column', padding: '24px 28px', transition: 'transform .5s cubic-bezier(.22,1,.36,1)', boxShadow: '-24px 0 70px rgba(0,0,0,.5)', transform: menuOpen ? 'translateX(0)' : 'translateX(105%)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 20, borderBottom: '1px solid #2a2a26', marginBottom: 24 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, letterSpacing: '-.035em', color: '#abcfb8' }}>LuminaDecor</span>
          <button onClick={() => setMenuOpen(false)} style={{ width: 40, height: 40, borderRadius: 9999, background: 'rgba(229,226,220,.06)', border: '1px solid rgba(229,226,220,.1)', color: '#e5e2dc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="ms" style={{ fontSize: 22 }}>close</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          <p style={{ fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 8px' }}>Navigate</p>
          {[
            { label: 'Home', href: '/' },
            { label: 'Shop All', href: '/shop' },
            { label: 'Living Room', href: '/shop/living-room' },
            { label: 'Bedroom', href: '/shop/bedroom' },
            { label: 'Dining', href: '/shop/dining' },
            { label: 'Lighting', href: '/shop/lighting' },
          ].map((l) => (
            <Link key={l.href} href={l.href} style={{ fontSize: 20, fontWeight: 500, color: '#e5e2dc', textDecoration: 'none', padding: '8px 0', borderBottom: '1px solid #1c1c18' }}>
              {l.label}
            </Link>
          ))}

          <div style={{ height: 1, background: '#2a2a26', margin: '16px 0' }} />
          <p style={{ fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8b928c', margin: '0 0 8px' }}>Account</p>
          <Link href="/account" style={{ fontSize: 16, color: '#c1c8c2', textDecoration: 'none', padding: '6px 0' }}>My Account</Link>
          <Link href="/account/orders" style={{ fontSize: 16, color: '#c1c8c2', textDecoration: 'none', padding: '6px 0' }}>Orders</Link>
          <Link href="/account/wishlist" style={{ fontSize: 16, color: '#c1c8c2', textDecoration: 'none', padding: '6px 0' }}>Wishlist</Link>
          <Link href="/cart" style={{ fontSize: 16, color: '#c1c8c2', textDecoration: 'none', padding: '6px 0' }}>Cart ({cartCount})</Link>
          <Link href="/login" style={{ fontSize: 16, color: '#abcfb8', textDecoration: 'none', padding: '6px 0' }}>Sign In</Link>
        </div>

        <p style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#424843', marginTop: 24 }}>Architecture of Atmosphere</p>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .nav-links-desktop { display: none !important; }
          .hamburger { display: flex !important; }
          nav { padding: 12px 12px 0 !important; }
        }
      `}</style>
    </>
  );
}
