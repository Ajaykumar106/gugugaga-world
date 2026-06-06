import React from 'react';
import Link from 'next/link';

import { ArrowForwardIcon } from '../Icons';

export default function HeroSection() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden bg-warm-cream">
        {/* Dark subtle overlay for text readability */}
        <div className="absolute inset-0 bg-elegant-charcoal/30 md:bg-elegant-charcoal/10 mix-blend-multiply z-10"></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Gugugaga fluffy penguin lifestyle"
          className="w-full h-full object-cover opacity-90 scale-105"
          src="/images/lifestyle.png"
        />
      </div>
      <div className="relative z-20 px-4 md:px-margin-desktop w-full max-w-container-max-width mx-auto">
        <div className="max-w-2xl bg-white/70 md:bg-white/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl border border-white/50 mt-20 md:mt-0 mx-2 md:mx-0">
          <h1 className="font-display-lg text-4xl md:text-display-lg text-elegant-charcoal mb-4 md:mb-6 leading-tight drop-shadow-sm">
            Your Digital Sanctuary of Softness.
          </h1>
          <p className="font-body-lg text-lg md:text-xl text-elegant-charcoal/90 mb-8 md:mb-10 font-medium">
            Premium lifestyle emotional assets designed for the modern curator. More than a plushie—it&apos;s a piece of quiet luxury for your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/collections" className="group w-full sm:w-auto justify-center bg-elegant-charcoal text-warm-cream px-8 py-4 rounded-full font-label-lg text-lg shadow-xl hover:shadow-2xl hover:bg-black transition-all duration-300 flex items-center gap-3 active:scale-95">
              Explore Collections
              <ArrowForwardIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/collections" className="w-full sm:w-auto justify-center text-center bg-white/60 backdrop-blur-md border-2 border-transparent hover:border-elegant-charcoal/10 hover:bg-white/80 px-8 py-4 rounded-full font-label-lg text-lg shadow-sm hover:shadow-md transition-all duration-300 text-elegant-charcoal active:scale-95">
              Our Vibe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
