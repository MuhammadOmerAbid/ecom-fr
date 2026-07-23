'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import useStore from '@/store/useStore';

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '#collections' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Journal', href: '#journal' },
];

export default function HomeNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useStore((s) => s.cart.reduce((sum, item) => sum + item.quantity, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-5 transition-colors duration-300 md:px-10 ${
          scrolled ? 'border-b border-hairline bg-ink' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <Link href="/" className="font-home-display text-xl font-black tracking-tight text-paper no-underline">
          LUMINA<span className="text-muted">DECOR</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-home-body text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/70 no-underline transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <Link href="/cart" className="font-home-body hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-paper no-underline md:inline-block">
            Cart ({cartCount})
          </Link>
          <Link href="/account" className="font-home-body hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/70 no-underline transition-colors hover:text-paper md:inline-block">
            Account
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-9 w-9 items-center justify-center border border-hairline text-paper md:hidden"
          >
            <span className="ms text-xl">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile full-screen drawer */}
      <div
        className="fixed inset-0 z-[110] flex flex-col bg-ink transition-[opacity,visibility] duration-400"
        style={{ opacity: menuOpen ? 1 : 0, visibility: menuOpen ? 'visible' : 'hidden' }}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="font-home-display text-xl font-black tracking-tight text-paper">LUMINADECOR</span>
          <button aria-label="Close" onClick={() => setMenuOpen(false)} className="flex h-9 w-9 items-center justify-center border border-hairline text-paper">
            <span className="ms text-xl">close</span>
          </button>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2 px-6">
          {[...NAV_LINKS, { label: 'Cart', href: '/cart' }, { label: 'Account', href: '/account' }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-hairline py-4 font-home-display text-3xl font-black text-paper no-underline"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="font-home-accent px-6 py-6 text-base italic text-muted">Architecture of Atmosphere</div>
      </div>
    </>
  );
}
