import React from 'react';
import Link from 'next/link';

export default function ShopTheRoom() {
  return (
    <section className="py-section-gap px-margin-desktop max-w-container-max-width mx-auto max-md:px-margin-mobile">
      <div className="mb-16">
        <h2 className="font-headline-lg text-headline-lg text-elegant-charcoal mb-4">Shop the Room</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Curated pairings for a cohesive aesthetic.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {/* Large Feature Card */}
        <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden group shadow-xl bg-digital-lavender/20 flex items-center justify-center border border-outline-variant/30">
          <div className="absolute inset-0 bg-gradient-to-t from-elegant-charcoal/80 via-transparent to-transparent z-10" />
          <span className="material-symbols-outlined text-6xl text-outline/20">shopping_bag</span>
          <div className="absolute inset-0 flex flex-col justify-end p-10 z-20">
            <span className="inline-block bg-soft-sage text-white px-3 py-1 rounded-full text-label-sm font-label-sm w-fit mb-4">Best Seller</span>
            <h3 className="font-headline-md text-headline-md text-white mb-2">The OG Penguin Hoodie</h3>
            <p className="text-white/80 mb-6 font-body-md">Architectural softness for your workspace.</p>
            <Link href="/products/pipsy-penguin" className="bg-white text-elegant-charcoal w-fit px-6 py-2 rounded-full font-label-lg text-label-lg squish-effect inline-block text-center">Shop Now — $89</Link>
          </div>
        </div>

        {/* Vertical Cards */}
        <div className="flex flex-col h-full">
          <div className="bg-surface-container-low rounded-[2rem] p-8 flex flex-col justify-between group overflow-hidden relative h-full shadow-xl border border-outline-variant/20">
            <div className="relative z-10">
              <h3 className="font-headline-md text-headline-md text-elegant-charcoal mb-2">Silk-Touch Apparel</h3>
              <p className="font-body-md text-on-surface-variant mb-4">Oversized loungewear in Digital Lavender.</p>
              <Link className="text-primary font-label-lg flex items-center gap-1 hover:gap-2 transition-all" href="/collections/apparel">
                Explore apparel <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
            <div className="absolute bottom-[-10%] right-[-10%] w-2/3 h-2/3 bg-digital-lavender/30 rounded-full blur-3xl z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
