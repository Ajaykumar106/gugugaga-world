"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';

const BANNERS = [
  {
    id: 1,
    image: "/images/hero_banner_1_new.png",
    alt: "Gugu Gaga World Kawaii Plushies",
    title: "KAWAII VIBES ONLY",
    subtitle: "New Premium Collection Drop",
    cta: "SHOP NOW",
    href: "/collections/all",
    gradient: "from-white via-pink-200 to-white",
    stroke: "2px #ff69b4"
  },
  {
    id: 2,
    image: "/images/hero_banner_2_new.png",
    alt: "Gugu Gaga World Aesthetic Room",
    title: "AESTHETIC LIVING",
    subtitle: "Transform your space with our plushies",
    cta: "DISCOVER",
    href: "/collections/all",
    gradient: "from-white via-amber-100 to-white",
    stroke: "2px #d97706"
  },
  {
    id: 3,
    image: "/images/hero_banner_3_new.png",
    alt: "Gugu Gaga World Cuddle Season",
    title: "CUDDLE SEASON IS HERE",
    subtitle: "The softest companions for every moment",
    cta: "SHOP PLUSHIES",
    href: "/collections/all",
    gradient: "from-white via-blue-200 to-white",
    stroke: "2px #3b82f6"
  },
  {
    id: 4,
    image: "/images/hero_banner_4_new.png",
    alt: "Gugu Gaga World Gifts",
    title: "GIFT SOMETHING CUTE",
    subtitle: "Perfect presents for every occasion",
    cta: "EXPLORE GIFTS",
    href: "/collections/all",
    gradient: "from-white via-purple-200 to-white",
    stroke: "2px #9333ea"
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
    }, 5000);
  }, []);

  // Auto-slide every 5 seconds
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

  // Touch swipe support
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
    const minSwipeDistance = 50;

    if (Math.abs(distance) >= minSwipeDistance) {
      if (distance > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden bg-white px-4 md:px-margin-desktop py-4 md:py-8"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
        {/* Slides with crossfade */}
        {BANNERS.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-[800ms] ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            aria-hidden={index !== currentIndex}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={banner.image}
              alt={banner.alt}
              className="absolute inset-0 w-full h-full object-cover object-center rounded-3xl"
              loading={index === 0 ? "eager" : "lazy"}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 rounded-3xl" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-32 px-6 md:px-16 lg:px-24 max-w-container-max-width mx-auto">
              <h2
                className={`font-display-lg text-4xl md:text-6xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r ${banner.gradient} font-bold tracking-tight mb-4 drop-shadow-2xl`}
                style={{ fontFamily: 'var(--font-fredoka), Fredoka, sans-serif', WebkitTextStroke: banner.stroke }}
              >
                {banner.title}
              </h2>
              <p className="text-lg md:text-2xl text-white/90 font-body-md mb-8 max-w-2xl drop-shadow-md">
                {banner.subtitle}
              </p>
              <a
                href={banner.href}
                className="inline-flex items-center justify-center bg-white text-elegant-charcoal px-8 py-4 rounded-full font-bold text-sm md:text-base uppercase tracking-widest hover:bg-digital-lavender hover:text-white transition-colors duration-300 w-fit shadow-xl"
              >
                {banner.cta}
              </a>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-all z-20"
          aria-label="Previous slide"
        >
          <span className="material-symbols-outlined text-xl md:text-3xl">chevron_left</span>
        </button>
        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-all z-20"
          aria-label="Next slide"
        >
          <span className="material-symbols-outlined text-xl md:text-3xl">chevron_right</span>
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/80 w-3"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
