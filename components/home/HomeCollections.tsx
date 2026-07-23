'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const COLLECTIONS = [
  {
    n: '01',
    title: 'Living Room',
    sub: 'Sofas, cushions & decorative accents.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2wGBLLBUJwm_Ye-xQfGL92c5tUqjodgv_hcTfgat2Pd-bhlekNqjr9eGAYIHEVd4bGpWAGv4KJ1nxzMl_clggfu8u2jsKxLNF-z-U853NgTmVawCZNz8cuerlhZmTy4lQ0wNUuJAgjEAIUNLWMA59Fx3_Q46-L4Ltu2rEFTcnkRZhKxlc47lVNVV0Nyswagw2PMP6uNA-7Wlpm2mJfD-KeCdYZLHekXnIj--Bg1gtt2ZpWxMUaqopbB35FdCggd5QRzxPRVlRrE8p',
    href: '/shop/living-room',
  },
  {
    n: '02',
    title: 'Bedroom',
    sub: 'Bedding, throws & nightstand essentials.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqwOAyig6knDwq7kg9FUg1eY-n0zEQj8BHsgxDA_LzsPXH4d-pXZem6F4G1hcHGg2RznfSo6fE5CjHpYnipA96mvfqd_GQ2NIZgq6QEzUaiHO439ZHOLH9sg4R4PwFfnAqjgiWiPmB7Yh1Dnz1DBk0bxrSJFPSysMZ1fcTRHf09fdrZydiAGBZ5gFjNZaCRBrLhwJZQRVkd5Zu0-8YsFsu_oe5VLrbUaqiQEnIkQqaH6rnoJkeIkrq0nTPAibxO57jI0Aw2nvU56WR',
    href: '/shop/bedroom',
  },
  {
    n: '03',
    title: 'Lighting',
    sub: 'Pendants, lamps & ambience.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLD8SqBTBhgy-hBs0F_f5ARQpStPX3NCLPEpSYe9Bp_jogYiUQnSCeHz0vXPXJDu1K-fMkcO3kaP0NOPdNLpzhPpR7UhLdNla9pBJJ9NVufk7TBUIssIsTodYrKa3WZU3ADpkRserSUcN1u3yO9UHCmc0q-5xVaVcMpXj384ywZf5I3frwIseT1IDW7Hv-xSERy-Y-YAskYo5Wu_6hgoarzXFsAnZngzlSJogoIdJbsA877X5N5I2ZkXh4tPxFoMWwMT0qLXqtFHzH',
    href: '/shop/lighting',
  },
];

export default function HomeCollections() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="collections" ref={sectionRef} className="bg-ink px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div data-reveal className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
          <div>
            <span className="font-home-accent text-xl italic text-muted">( Collections )</span>
            <h2 className="mt-4 font-home-display font-black leading-[0.95] tracking-tighter text-paper" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
              Curated for the modern sanctuary.
            </h2>
          </div>
          <Link href="/shop" className="font-home-body inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.15em] text-paper no-underline">
            Explore All <span className="ms text-xl">arrow_forward</span>
          </Link>
        </div>

        <div className="flex flex-col">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              data-reveal
              className="group grid grid-cols-1 items-center gap-6 border-b border-hairline py-10 no-underline transition-colors hover:bg-white/[0.03] md:grid-cols-[80px_1fr_140px_auto] md:gap-10 md:py-12"
            >
              <span className="font-mono text-sm text-muted">{col.n}</span>
              <div>
                <h3 className="font-home-display text-3xl font-black text-paper md:text-4xl">{col.title}</h3>
                <p className="font-home-body mt-2 text-sm text-muted">{col.sub}</p>
              </div>
              <div className="relative hidden h-24 w-32 overflow-hidden md:block">
                <Image
                  src={col.img}
                  alt={col.title}
                  fill
                  sizes="128px"
                  className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <span className="ms text-3xl text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                arrow_forward
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
