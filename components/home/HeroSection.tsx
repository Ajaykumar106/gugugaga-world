import React from 'react';
import Link from 'next/link';

import { ArrowForwardIcon } from '../Icons';

export default function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center bg-warm-cream">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          className="w-full h-full object-cover opacity-90"
          alt="Gugugaga Penguin Lifestyle" 
          src="/images/lifestyle.png"
        />
      </div>
      <div className="relative z-20 px-4 md:px-margin-desktop w-full max-w-container-max-width mx-auto py-12">
        <div className="max-w-xl bg-white/95 p-6 md:p-10 shadow-lg border border-outline-variant/20 mx-auto sm:mx-0">
          <h1 className="font-display-lg text-4xl md:text-5xl text-elegant-charcoal mb-4 leading-tight font-bold text-left">
            Your Digital Sanctuary.
          </h1>
          <p className="font-body-lg text-lg text-elegant-charcoal/90 mb-8 font-medium text-left">
            Premium lifestyle emotional assets. More than a plushie—it&apos;s quiet luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/collections" 
              className="bg-elegant-charcoal text-white font-label-lg text-lg px-8 py-4 text-center font-bold hover:bg-black w-full sm:w-auto"
            >
              SHOP NOW
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
