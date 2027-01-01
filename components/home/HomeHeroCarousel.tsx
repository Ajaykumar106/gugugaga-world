"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface HeroBanner {
  id: number;
  src: string;
  alt: string;
  href: string;
  title: string;
  subtitle: string;
  cta: string;
  objectPosition?: string;
}

const BANNERS: HeroBanner[] = [
  { 
    id: 1, src: "/images/image1.jpeg", alt: "Gugu Gaga Mascot", href: "/collections",
    title: "Gugu Gaga World",
    subtitle: "Your Kawaii Journey Starts Here",
    cta: "DISCOVER MORE",
  },
  {
    id: 5, src: "/images/gugugaga_happy_new_year.jpg", alt: "Happy New Year from Gugu Gaga World", href: "/collections?sort=newest",
    title: "HAPPY NEW YEAR!",
    subtitle: "Wishing You Cozy Cuddles, Joy & Magical Gugu Gaga Moments All Year",
    cta: "SHOP NEW ARRIVALS",
    objectPosition: "object-[32%_center] md:object-center",
  },
  { 
    id: 2, src: "/images/hero_ad_sale.png", alt: "Huge Summer Sale", href: "/collections/sale",
    title: "MEGA PLUSHIE SALE",
    subtitle: "Up to 50% Off Your Favorite Cuddles",
    cta: "SHOP THE SALE",
  },
  { 
    id: 3, src: "/images/penguin_apparel_hero.png", alt: "Trending Now Flash Sale", href: "/collections/trending",
    title: "FLAT 40% OFF - TRENDING NOW",
    subtitle: "Grab the most viral Kawaii products before they sell out!",
    cta: "GRAB THE DEAL",
  },
  {
    id: 4, src: "/images/penguin_gifts_hero.png", alt: "Gugu Gaga Cozy Kawaii Gift Collection", href: "/collections/all",
    title: "COZY KAWAII GIFT COLLECTION",
    subtitle: "Subscribe to Our Newsletter for 10% OFF Your First Order",
    cta: "EXPLORE GIFTS",
  }
];

export default function HomeHeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const resetAutoSlide = useCallback(() => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    autoSlideRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, 4500); // 4.5 seconds like Uni Seoul
  }, []);

  useEffect(() => {
    resetAutoSlide();
    return () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    };
  }, [resetAutoSlide]);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    resetAutoSlide();
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning, resetAutoSlide]);

  const goNext = useCallback(() => {
    goTo((currentIndex + 1) % BANNERS.length);
  }, [currentIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo((currentIndex - 1 + BANNERS.length) % BANNERS.length);
  }, [currentIndex, goTo]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (Math.abs(distance) >= 50) {
      if (distance > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      className="relative w-full aspect-[4/5] md:aspect-auto md:h-[85vh] overflow-hidden bg-[#FDF8F5]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full h-full">
        {BANNERS.map((banner, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              aria-hidden={!isActive}
            >
              <div className={`relative w-full h-full ${isActive ? "animate-ken-burns" : ""}`}>
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  className={`object-cover ${banner.objectPosition ?? "object-center"}`}
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="100vw"
                />
              </div>
              
              {/* Subtle gradient overlay for crisp text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-black/10 pointer-events-none" />
              
              {/* Text Overlay with staggered entrance */}
              <div
                key={isActive ? `active-${banner.id}` : `idle-${banner.id}`}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20 pointer-events-none"
              >
                {index === 0 ? (
                  <h1 className="font-chibi text-4xl md:text-6xl lg:text-7xl text-white mb-2 md:mb-4 tracking-wide drop-shadow-lg animate-fade-in-up">
                    {banner.title}
                  </h1>
                ) : (
                  <p className="font-chibi text-3xl md:text-5xl lg:text-7xl text-white mb-2 md:mb-4 tracking-wide drop-shadow-lg animate-fade-in-up">
                    {banner.title}
                  </p>
                )}
                <p className="text-sm md:text-xl lg:text-2xl font-bold text-white mb-6 md:mb-10 drop-shadow-md max-w-2xl animate-fade-in-up" style={{ animationDelay: "90ms" }}>
                  {banner.subtitle}
                </p>
                <Link
                  href={banner.href}
                  style={{ animationDelay: "180ms" }}
                  className="pointer-events-auto animate-fade-in-up font-bubble px-8 md:px-12 py-3 md:py-4 bg-white/95 text-elegant-charcoal rounded-full font-semibold uppercase tracking-[0.14em] text-xs md:text-sm hover:bg-elegant-charcoal hover:text-white transition-[background-color,color,transform] duration-300 shadow-xl hover:scale-105 active:scale-95"
                >
                  {banner.cta}
                </Link>
              </div>
            </div>
          );
        })}

        {/* Minimal Dot Indicators (Bottom Center) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 bg-black/25 backdrop-blur-sm px-3.5 py-2 rounded-full">
          {BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white w-7 shadow-sm" : "bg-white/60 hover:bg-white/90 w-2"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
