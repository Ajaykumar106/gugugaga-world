"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';

const BANNERS = [
  {
    id: 1,
    type: "image", // can be "video" later
    src: "/images/uni_hero_1.png", // Gugu Gaga meme plushie placeholder
    alt: "Gugu Gaga World Premium Plushies",
    title: "KAWAII VIBES",
    subtitle: "New Premium Collection Drop",
    cta: "SHOP NOW",
    href: "/collections/all",
  },
  {
    id: 2,
    type: "video",
    src: "", // Video placeholder for user to add later
    poster: "/images/uni_hero_2.png",
    alt: "Gugu Gaga World Aesthetic Room",
    title: "AESTHETIC LIVING",
    subtitle: "Transform your space",
    cta: "DISCOVER",
    href: "/collections/all",
  },
  {
    id: 3,
    type: "image",
    src: "/images/uni_hero_3.png",
    alt: "Gugu Gaga World Cuddle Season",
    title: "CUDDLE SEASON",
    subtitle: "The softest companions",
    cta: "SHOP PLUSHIES",
    href: "/collections/all",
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
    }, 6000); // 6 seconds for better read time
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
      className="relative w-full aspect-[4/5] md:aspect-auto md:h-[85vh] overflow-hidden bg-white"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full h-full">
        {BANNERS.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-[800ms] ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={index !== currentIndex}
          >
            {banner.type === 'video' ? (
              <div className="absolute inset-0 w-full h-full bg-gray-100 flex items-center justify-center">
                {banner.src ? (
                  <video 
                    src={banner.src} 
                    poster={banner.poster}
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4">
                     <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">movie</span>
                     <p className="text-gray-500 font-body-md">Video Placeholder (Add src later)</p>
                  </div>
                )}
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={banner.src}
                alt={banner.alt}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading={index === 0 ? "eager" : "lazy"}
              />
            )}
            
            {/* Minimalist Gradient Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 lg:px-24 max-w-container-max-width mx-auto">
              <h2 className="font-display-lg text-4xl md:text-6xl lg:text-7xl text-white font-bold tracking-tight mb-3 drop-shadow-md">
                {banner.title}
              </h2>
              <p className="text-lg md:text-xl text-white/95 font-body-md mb-8 max-w-xl drop-shadow">
                {banner.subtitle}
              </p>
              <Link
                href={banner.href}
                className="inline-flex items-center justify-center bg-digital-lavender text-white px-8 py-4 rounded-full font-bold text-sm md:text-base uppercase tracking-widest hover:bg-elegant-charcoal hover:scale-105 transition-all duration-300 w-fit shadow-lg"
              >
                {banner.cta}
              </Link>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/30 hover:bg-white/60 backdrop-blur-md flex items-center justify-center text-white hover:text-elegant-charcoal transition-all z-20"
          aria-label="Previous slide"
        >
          <span className="material-symbols-outlined text-2xl">chevron_left</span>
        </button>
        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/30 hover:bg-white/60 backdrop-blur-md flex items-center justify-center text-white hover:text-elegant-charcoal transition-all z-20"
          aria-label="Next slide"
        >
          <span className="material-symbols-outlined text-2xl">chevron_right</span>
        </button>

        {/* Minimal Dot Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
          {BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/80 w-2"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
