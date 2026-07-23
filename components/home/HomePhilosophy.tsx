'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HomePhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="flex flex-col bg-ink lg:flex-row">
      <div data-reveal className="flex w-full flex-col justify-center px-6 py-24 md:px-10 lg:w-1/2 lg:py-0 lg:pl-10 lg:pr-16">
        <span className="font-home-accent text-xl italic text-muted">( Our Philosophy )</span>
        <h2 className="mt-6 font-home-display font-black leading-[0.98] tracking-tighter text-paper" style={{ fontSize: 'clamp(30px, 4.5vw, 52px)' }}>
          Not a style.
          <br />
          A standard.
        </h2>
        <p className="font-home-body mt-8 max-w-md text-base leading-relaxed text-muted">
          We believe in the longevity of objects. Every piece is sourced from sustainable forests and produced using ethical methods that honor the artisan and the earth.
        </p>
        <p className="font-home-body mt-4 max-w-md text-base leading-relaxed text-muted">
          Materials chosen to age beautifully — ensuring your home remains a testament to quality for generations, not seasons.
        </p>
        <div className="mt-12 flex gap-12 border-t border-hairline pt-8">
          <div>
            <div className="font-mono text-3xl font-bold text-paper">100%</div>
            <div className="font-home-body mt-2 text-[11px] uppercase tracking-[0.15em] text-muted">Recycled Packaging</div>
          </div>
          <div>
            <div className="font-mono text-3xl font-bold text-paper">Direct</div>
            <div className="font-home-body mt-2 text-[11px] uppercase tracking-[0.15em] text-muted">Artisan Partnership</div>
          </div>
        </div>
      </div>

      <div className="relative min-h-[360px] w-full lg:min-h-[640px] lg:w-1/2">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1WCDtlbTY7jYonJUM3jX6C_IZWylIXzgxPE8_ntk1B_EinspxO7UuREWmTevKLxMqD4wdc6W0I-kG5OrvPmucrysj6h6eKj4EPA2KlN0ysGTDmBS2tlfvB_ux52IGHU29SNB3va7278tx7P-enYaPHaIRaZ1Cy93E5_Zgby7ymIvOU-9ZPHLEdg29Ll214_0kjLWJJRkIiqd2nAVgi4-dWAhiRmHousnNY9LuMM2bJicAY9j2aANbyOoS2jjQVHxps_yY1pWH94Fp"
          alt="Craftsmanship detail"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover grayscale contrast-125"
        />
      </div>
    </section>
  );
}
