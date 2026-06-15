import React from 'react';
import Link from 'next/link';

import { ArrowForwardIcon } from '../Icons';

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center bg-warm-cream overflow-hidden">
      {/* Background Image */}
      <img src="/images/cute_penguin_hero.png" alt="Cute Baby Penguin" className="absolute inset-0 w-full h-full object-cover opacity-80" />
      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/60 to-transparent"></div>
      <div className="relative z-20 px-4 md:px-margin-desktop w-full max-w-container-max-width mx-auto py-16 md:py-24">
        <div className="max-w-3xl bg-white/40 backdrop-blur-xl p-8 md:p-12 shadow-2xl border border-white/50 mx-auto rounded-3xl text-center">
          <h1 className="font-display-lg text-4xl md:text-6xl text-elegant-charcoal mb-6 leading-tight font-bold">
            Premium Penguin Plushies &amp; Collectibles.
          </h1>
          <p className="font-body-lg text-lg md:text-xl text-elegant-charcoal/90 mb-10 font-medium">
            Discover the softest, highest-quality penguin companions, accessories, and gifts for your collection.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/collections" 
              className="bg-elegant-charcoal text-white font-label-lg text-lg px-10 py-5 text-center font-bold hover:bg-black w-full sm:w-auto rounded-xl transition-colors"
            >
              SHOP ALL PLUSHIES
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
