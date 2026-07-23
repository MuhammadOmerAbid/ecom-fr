'use client';

import Link from 'next/link';
import Image from 'next/image';
import useStore from '@/store/useStore';
import Marquee from './Marquee';

export default function HomeHero() {
  const addToCart = useStore((s) => s.addToCart);

  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden bg-ink pt-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center gap-10 px-6 md:px-10 lg:flex-row lg:items-center lg:gap-16">
        {/* Left: statement */}
        <div className="animate-rev-up flex-1">
          <div className="font-home-accent mb-6 flex items-center gap-3 text-lg italic text-muted">
            <span className="h-px w-8 bg-muted not-italic" />
            Exclusive Artisan Collection
          </div>
          <h1
            className="font-home-display font-black leading-[0.92] tracking-tighter text-paper"
            style={{ fontSize: 'clamp(48px, 8vw, 108px)' }}
          >
            MAKE
            <br />
            SPACE FOR
            <br />
            <span className="text-transparent [-webkit-text-stroke:1.5px_#f5f4f0]">SOMETHING</span>
            <br />
            BETTER.
          </h1>
          <p className="font-home-body mt-8 max-w-md text-base leading-relaxed text-muted">
            Redefine your interior with our exclusive artisan collection. Every piece is handcrafted for the modern sanctuary — no compromise, no filler.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="font-home-body group inline-flex items-center gap-3 border border-paper bg-paper px-9 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-ink no-underline transition-colors hover:bg-ink hover:text-paper"
            >
              Shop Now
              <span className="ms text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
            <Link
              href="/shop"
              className="font-home-body inline-flex items-center gap-3 border border-hairline px-9 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-paper no-underline transition-colors hover:border-paper"
            >
              View Collections
            </Link>
          </div>
        </div>

        {/* Right: product */}
        <div className="animate-fade-up delay-400 relative flex flex-1 items-end justify-center">
          <div className="relative w-full max-w-[420px]">
            <div className="animate-floaty relative aspect-[3/4] w-full overflow-hidden border border-hairline">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaOUUWQnThOvcNfppaRWdS01-jTdO8653EgEciHCldudYblW6r2whIrodP6R60KY1soj4MZfSQQEoKYGuXA5cLELo_G4oEbpL-piPB4g5OfoGUb6ZB4pDoJeoIvnGQ2OhOKIWWcYTviqXYPA3AcfIb3bzy_w-PPf4_AasOGaM6Va930K6vpOEBH8ELMQapePp9uCaTbiWx8QuADr0iT9A3Ujsz311uioNugnHDg_cEIUYsHbzyObKBHYP4eGXVfmPLoKwCqbzuiGjR"
                alt="Orris Chair in emerald velvet"
                fill
                sizes="420px"
                className="object-cover grayscale contrast-125"
                priority
              />
              <div className="absolute right-4 top-4 bg-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                −5% Off
              </div>
            </div>

            {/* Product card */}
            <div className="animate-card-up -mt-px flex items-center justify-between gap-4 border border-t-0 border-hairline bg-ink-soft p-6">
              <div>
                <h2 className="font-home-display text-lg font-bold text-paper">Orris Chair</h2>
                <span className="mt-1 block font-mono text-xs text-muted">(124 reviews)</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-lg font-bold text-paper">$320</span>
                <button
                  onClick={() => addToCart({ id: 'orris-chair', name: 'Orris Chair', price: 320, image: '', quantity: 1, maxQty: 10 })}
                  aria-label="Add to cart"
                  className="flex h-11 w-11 items-center justify-center border border-paper text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  <span className="ms text-xl">shopping_bag</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker strip */}
      <div className="font-home-body border-t border-hairline py-5 text-sm font-semibold uppercase tracking-[0.25em] text-paper">
        <Marquee text="Artisan Crafted" separator="·" />
      </div>
    </section>
  );
}
