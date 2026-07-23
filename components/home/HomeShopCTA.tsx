'use client';

import Link from 'next/link';
import Image from 'next/image';

const PREVIEW_ITEMS = [
  { label: 'Velvet Cushions', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80', price: 'From PKR 1,800' },
  { label: 'Linen Throws', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', price: 'From PKR 3,200' },
  { label: 'Marble Trays', img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80', price: 'From PKR 5,800' },
  { label: 'Rattan Pendants', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', price: 'From PKR 8,900' },
];

export default function HomeShopCTA() {
  return (
    <section className="bg-paper px-6 py-28 text-ink md:px-10 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div data-reveal className="mb-16 flex flex-wrap items-end justify-between gap-8 border-b border-ink/10 pb-8">
          <div>
            <span className="font-home-accent text-xl italic text-ink/50">( The Full Collection )</span>
            <h2 className="mt-4 font-home-display font-black leading-[0.95] tracking-tighter" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
              200+ pieces.
              <br />
              One destination.
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-home-body group inline-flex items-center gap-3 border border-ink bg-ink px-9 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-paper no-underline transition-colors hover:bg-paper hover:text-ink"
          >
            Browse the Shop
            <span className="ms text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </div>

        <div data-reveal className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {PREVIEW_ITEMS.map((item) => (
            <Link key={item.label} href="/shop" className="group relative block aspect-[3/4] overflow-hidden no-underline">
              <Image
                src={item.img}
                alt={item.label}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-home-body text-sm font-bold text-paper">{item.label}</p>
                <p className="mt-1 font-mono text-[11px] text-paper/70">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
