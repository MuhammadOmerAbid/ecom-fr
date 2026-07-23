'use client';

import { useState } from 'react';

export default function HomeNewsletter() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="journal" className="bg-ink px-6 py-28 md:px-10 lg:py-36">
      <div data-reveal className="mx-auto max-w-2xl text-center">
        <span className="font-home-accent text-xl italic text-muted">( The Lumina Journal )</span>
        <h2 className="mt-6 font-home-display font-black leading-[0.98] tracking-tighter text-paper" style={{ fontSize: 'clamp(30px, 4.5vw, 52px)' }}>
          Designed for the refined home.
        </h2>
        <p className="font-home-body mx-auto mt-6 max-w-md text-base leading-relaxed text-muted">
          Exclusive access to new collection drops, designer interviews, and interior inspiration — delivered with intention.
        </p>

        {submitted ? (
          <div className="font-home-body animate-fade-up mt-10 border border-hairline px-8 py-5 text-sm font-bold uppercase tracking-[0.15em] text-paper">
            Welcome to The Lumina Journal ✓
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-md flex-col gap-0 border-b border-paper sm:flex-row sm:items-end">
            <input
              type="email"
              required
              placeholder="email@example.com"
              className="font-home-body w-full flex-1 border-0 bg-transparent py-4 text-base text-paper placeholder:text-muted focus:outline-none"
            />
            <button
              type="submit"
              className="font-home-body whitespace-nowrap px-2 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-paper transition-opacity hover:opacity-60"
            >
              Subscribe →
            </button>
          </form>
        )}
        <p className="font-home-body mt-6 text-[11px] uppercase tracking-[0.15em] text-muted">Privacy is a luxury. We respect yours.</p>
      </div>
    </section>
  );
}
