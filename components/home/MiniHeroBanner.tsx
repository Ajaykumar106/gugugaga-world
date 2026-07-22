import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MiniHeroBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  imageSrc?: string;
  bgColor?: string;
}

export default function MiniHeroBanner({
  title = "PLUSHIES THAT SPARK JOY, OH-SO-PERFECT!",
  subtitle = "FIND YOUR ULTIMATE COZY COMPANION TODAY",
  ctaText = "EXPLORE COLLECTION",
  ctaLink = "/collections/all",
  imageSrc = "/images/penguin_premium_plush_hero.png",
  bgColor = "#F3EFFB"
}: MiniHeroBannerProps) {
  // Use premium image if default image was requested
  const finalImage = imageSrc === "/images/cute_penguin_hero.png" ? "/images/penguin_premium_plush_hero.png" : imageSrc;

  return (
    <section className="py-8 md:py-16">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div 
          className="relative w-full rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-14 border border-outline-variant/40 shadow-xl transition-all duration-500 hover:shadow-2xl"
          style={{ 
            background: bgColor.startsWith('#') 
              ? `linear-gradient(135deg, ${bgColor} 0%, #FAF8F5 100%)` 
              : bgColor 
          }}
        >
          {/* Subtle Ambient Decorative Circles */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-digital-lavender/10 blur-3xl pointer-events-none" />

          {/* Left Text Content */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10 mb-8 md:mb-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-outline-variant/50 shadow-sm backdrop-blur-md mb-5">
              <span className="w-2 h-2 rounded-full bg-digital-lavender animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-elegant-charcoal/80">
                {subtitle}
              </span>
            </div>

            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-5xl text-elegant-charcoal font-black uppercase tracking-tight leading-[1.1] mb-6">
              {title}
            </h2>

            <Link 
              href={ctaLink}
              className="group relative inline-flex items-center gap-3 bg-elegant-charcoal text-white hover:bg-digital-lavender transition-all duration-300 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs md:text-sm shadow-md hover:shadow-lg hover:scale-[1.02]"
            >
              <span>{ctaText}</span>
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
          
          {/* Right Hero Image Container */}
          <div className="w-full md:w-1/2 relative h-[280px] md:h-[380px] z-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-2xl transform scale-75" />
            <div className="relative w-full h-full transform transition-transform duration-700 hover:scale-105">
              <Image 
                src={finalImage} 
                alt={title} 
                fill 
                priority
                className="object-contain object-center drop-shadow-2xl" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
