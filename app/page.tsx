'use client';

import { useState, useEffect } from 'react';
import HomePreloader from '@/components/home/HomePreloader';
import HomeNav from '@/components/home/HomeNav';
import HomeHero from '@/components/home/HomeHero';
import HomeCollections from '@/components/home/HomeCollections';
import HomePhilosophy from '@/components/home/HomePhilosophy';
import HomeShopCTA from '@/components/home/HomeShopCTA';
import HomeNewsletter from '@/components/home/HomeNewsletter';
import HomeFooter from '@/components/home/HomeFooter';

export default function Home() {
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1800);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <HomePreloader visible={splash} />
      <div className="relative w-full overflow-hidden bg-ink font-home-body">
        <HomeNav />
        <HomeHero />
        <HomeCollections />
        <HomePhilosophy />
        <HomeShopCTA />
        <HomeNewsletter />
        <HomeFooter />
      </div>
    </>
  );
}
