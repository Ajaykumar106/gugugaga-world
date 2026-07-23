"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MiniHeroBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  imageSrc?: string; // Kept for backwards compatibility
  images?: string[];
  bgColor?: string;
}

const DEFAULT_IMAGES = [
  "/images/penguin_premium_plush_hero.png",
  "/images/kawaii_penguin_lifestyle.png",
  "/images/plushie_bed_hero.png",
  "/images/cute_penguin_hero.png"
];

export default function MiniHeroBanner({
  title = "PLUSHIES THAT SPARK JOY, OH-SO-PERFECT!",
  subtitle = "FIND YOUR ULTIMATE COZY COMPANION TODAY",
  ctaText = "EXPLORE COLLECTION",
  ctaLink = "/collections/all",
  imageSrc,
  images,
  bgColor = "#F3EFFB"
}: MiniHeroBannerProps) {
  // Use provided images, or fallback to single imageSrc, or use defaults
  const carouselImages = images && images.length > 0 
    ? images 
    : (imageSrc ? [imageSrc === "/images/cute_penguin_hero.png" ? "/images/penguin_premium_plush_hero.png" : imageSrc] : DEFAULT_IMAGES);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (carouselImages.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 3000); // Change image every 3 seconds
    
    return () => clearInterval(interval);
  }, [carouselImages.length]);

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
          
          {/* Right Hero Image Container (Animated Carousel) */}
          <div className="w-full md:w-1/2 relative h-[280px] md:h-[380px] z-10 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-2xl transform scale-75" />
            
            {carouselImages.map((src, idx) => (
              <div 
                key={`${src}-${idx}`}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out transform ${
                  idx === currentIndex 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
                }`}
              >
                <div className="relative w-full h-full transform transition-transform duration-700 hover:scale-105">
                  <Image 
                    src={src} 
                    alt={`${title} - Image ${idx + 1}`} 
                    fill 
                    priority={idx === 0}
                    className="object-contain object-center drop-shadow-2xl" 
                  />
                </div>
              </div>
            ))}

            {/* Dot Indicators */}
            {carouselImages.length > 1 && (
              <div className="absolute bottom-2 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to image ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? 'w-6 bg-elegant-charcoal' : 'w-2 bg-elegant-charcoal/30 hover:bg-elegant-charcoal/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
