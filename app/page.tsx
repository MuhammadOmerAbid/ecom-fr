'use client';

import { useState, useEffect } from 'react';
import Splash from '@/components/Splash';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Collections from '@/components/Collections';
import Craftsmanship from '@/components/Craftsmanship';
import Products from '@/components/Products';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2300);

    // Scroll-reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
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
      <Splash visible={splash} />
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden', background: '#141410' }}>
        <Nav />
        <Hero />
        <Collections />
        <Craftsmanship />
        <Products />
        <Newsletter />
        <Footer />
      </div>
    </>
  );
}
