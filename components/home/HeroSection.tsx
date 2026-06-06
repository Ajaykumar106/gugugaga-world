import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden bg-warm-cream">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Architectural minimalist interior"
          className="w-full h-full object-cover opacity-90"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAETByGpXu0rSspqT_tIvSQ72Ks_ovx_nSCqkSixVNuppEB2b7q2dJABtjKyW6UJb1WqB0tZLXMrjAdlnAG2crZjKn-eKn4RQ4IT8SkqZOlKQThGCMkRb-ByY_4wWsHITBy34j9ycgNufmMmzUO_AtlSxLI5GHHfTViuwABP3d5Tt1oBAZ6lX8Yuy1ndvTjDSLJJCD6vGTxoQ8EIyStt6ET1w8-GpSszsLbf377_s3VvDg-IUS7WebfrsYuv347d_HKHtKBMc8DIA8"
        />
      </div>
      <div className="relative z-10 px-margin-desktop w-full max-w-container-max-width mx-auto max-md:px-margin-mobile">
        <div className="max-w-2xl glass-card p-12 rounded-xl">
          <h1 className="font-display-lg text-display-lg text-elegant-charcoal mb-6 leading-tight max-md:text-display-lg-mobile">
            Your Digital Sanctuary of Softness.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10">
            Premium lifestyle emotional assets designed for the modern curator. More than a plushie—it&apos;s a piece of quiet luxury for your home.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/collections" className="bg-primary text-white px-8 py-4 rounded-full font-label-lg text-label-lg squish-effect transition-all flex items-center gap-2">
              Explore Collections
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <Link href="/collections" className="bg-white/40 backdrop-blur-md border border-elegant-charcoal/20 px-8 py-4 rounded-full font-label-lg text-label-lg squish-effect transition-all text-elegant-charcoal">
              Our Vibe
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
