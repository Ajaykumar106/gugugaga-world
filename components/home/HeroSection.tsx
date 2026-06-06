import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden bg-warm-cream">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Gugugaga fluffy penguin lifestyle"
          className="w-full h-full object-cover opacity-90"
          src="/images/lifestyle.png"
        />
      </div>
      <div className="relative z-10 px-4 md:px-margin-desktop w-full max-w-container-max-width mx-auto">
        <div className="max-w-2xl glass-card p-6 md:p-12 rounded-xl mt-20 md:mt-0 mx-2 md:mx-0">
          <h1 className="font-display-lg text-4xl md:text-display-lg text-elegant-charcoal mb-4 md:mb-6 leading-tight">
            Your Digital Sanctuary of Softness.
          </h1>
          <p className="font-body-lg text-lg md:text-xl text-on-surface-variant mb-8 md:mb-10">
            Premium lifestyle emotional assets designed for the modern curator. More than a plushie—it&apos;s a piece of quiet luxury for your home.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/collections" className="w-full sm:w-auto justify-center bg-primary text-white px-8 py-4 rounded-full font-label-lg text-label-lg squish-effect transition-all flex items-center gap-2">
              Explore Collections
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link href="/collections" className="w-full sm:w-auto justify-center text-center bg-white/40 backdrop-blur-md border border-elegant-charcoal/20 px-8 py-4 rounded-full font-label-lg text-label-lg squish-effect transition-all text-elegant-charcoal">
              Our Vibe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
