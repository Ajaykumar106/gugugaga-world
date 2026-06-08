import React from 'react';
import Link from 'next/link';

export default function ShopTheRoom() {
  return (
    <section className="py-section-gap px-margin-desktop max-w-container-max-width mx-auto max-md:px-margin-mobile">
      <div className="mb-16">
        <h2 className="font-headline-lg text-headline-lg text-elegant-charcoal mb-4">Shop the Room</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Curated pairings for a cohesive aesthetic.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Large Feature Card */}
        <div className="md:col-span-7 aspect-[4/5] relative rounded-[2rem] overflow-hidden group shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Penguin Plushie Lifestyle"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src="/images/hero.png"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-elegant-charcoal/60 to-transparent flex flex-col justify-end p-10">
            <span className="inline-block bg-soft-sage text-white px-3 py-1 rounded-full text-label-sm font-label-sm w-fit mb-4">Best Seller</span>
            <h3 className="font-headline-md text-headline-md text-white mb-2">The OG Penguin Hoodie</h3>
            <p className="text-white/80 mb-6 font-body-md">Architectural softness for your workspace.</p>
            <Link href="/products/pipsy-penguin" className="bg-white text-elegant-charcoal w-fit px-6 py-2 rounded-full font-label-lg text-label-lg squish-effect inline-block text-center">Shop Now — $89</Link>
          </div>
        </div>

        {/* Vertical Cards */}
        <div className="md:col-span-5 grid grid-rows-2 gap-gutter">
          <div className="bg-surface-container-low rounded-[2rem] p-8 flex flex-col justify-between group overflow-hidden relative min-h-[240px] shadow-xl">
            <div className="relative z-10">
              <h3 className="font-headline-md text-headline-md text-elegant-charcoal mb-2">Silk-Touch Apparel</h3>
              <p className="font-body-md text-on-surface-variant mb-4">Oversized loungewear in Digital Lavender.</p>
              <Link className="text-primary font-label-lg flex items-center gap-1 hover:gap-2 transition-all" href="/collections">
                Explore apparel <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Luxury Apparel"
              className="absolute bottom-[-10%] right-[-10%] w-2/3 h-auto object-contain transition-transform group-hover:scale-105"
              src="/images/texture.png"
            />
          </div>
          <div className="bg-secondary-container/30 rounded-[2rem] p-8 flex flex-col justify-between group overflow-hidden relative min-h-[240px] shadow-xl">
            <div className="relative z-10">
              <h3 className="font-headline-md text-headline-md text-elegant-charcoal mb-2">Curated Accessories</h3>
              <p className="font-body-md text-on-surface-variant mb-4">Emotional accents for your everyday.</p>
              <Link className="text-primary font-label-lg flex items-center gap-1 hover:gap-2 transition-all" href="/collections">
                View all <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Premium Accessories"
              className="absolute bottom-[-20%] right-[-10%] w-3/4 h-auto object-contain transition-transform group-hover:rotate-6"
              src="/images/lifestyle.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
