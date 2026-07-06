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
  subtitle = "FIND YOUR COMPANION TODAY",
  ctaText = "SHOP ALL",
  ctaLink = "/collections/all",
  imageSrc = "/images/cute_penguin_hero.png",
  bgColor = "#FDF2CE" // warm yellow like in screenshot
}: MiniHeroBannerProps) {
  return (
    <section className="py-8 md:py-12">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div 
          className="relative w-full rounded-[2rem] overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-12 shadow-sm"
          style={{ backgroundColor: bgColor }}
        >
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10 mb-8 md:mb-0">
            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-5xl text-elegant-charcoal font-black uppercase tracking-wide leading-tight mb-4">
              {title}
            </h2>
            <Link 
              href={ctaLink}
              className="inline-flex items-center gap-2 border-2 border-elegant-charcoal text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-colors px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs md:text-sm"
            >
              <span className="material-symbols-outlined text-base">search</span>
              {ctaText}
            </Link>
          </div>
          
          <div className="w-full md:w-1/2 relative h-[250px] md:h-[350px] z-0">
            <Image 
              src={imageSrc} 
              alt={title} 
              fill 
              className="object-contain object-center md:object-right" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
