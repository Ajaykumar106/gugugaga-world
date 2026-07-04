"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const BANNERS = [
  { 
    id: 1, src: "/images/uni_hero_1.png", alt: "Kawaii Vibes", href: "/collections",
    title: "Meet your new favorite companions!",
    cta: "SHOP NOW",
    textColor: "#FF85A1", // Pink
    strokeColor: "white",
    fontFamily: '"Comic Sans MS", "Baloo 2", cursive, sans-serif'
  },
  { 
    id: 2, src: "/images/uni_hero_2.png", alt: "Aesthetic Living", href: "/collections",
    title: "Soft essentials for your daily cute routine",
    cta: "DISCOVER",
    textColor: "#81C784", // Soft green
    strokeColor: "white",
    fontFamily: 'var(--font-fredoka), "Fredoka One", cursive'
  },
  { 
    id: 3, src: "/images/uni_hero_3.png", alt: "Cuddle Season", href: "/collections",
    title: "Cuddle season is here with the softest plushies",
    cta: "SHOP PLUSHIES",
    textColor: "#9FA8DA", // Lavender/Blue
    strokeColor: "white",
    fontFamily: '"Comic Sans MS", "Baloo 2", cursive, sans-serif'
  },
  { 
    id: 4, src: "/images/anime_penguin_group.png", alt: "Penguin Group", href: "/collections?category=kawaii",
    title: "Join the Gugu Gaga family today!",
    cta: "EXPLORE KAWAII",
    textColor: "#FFB74D", // Orange
    strokeColor: "white",
    fontFamily: 'var(--font-fredoka), "Fredoka One", cursive'
  },
  { 
    id: 5, src: "/images/anime_penguin_butterfly.png", alt: "Penguin Nature", href: "/collections",
    title: "Find your magical companion",
    cta: "SHOP NOW",
    textColor: "#4FC3F7", // Light Blue
    strokeColor: "white",
    fontFamily: '"Comic Sans MS", "Baloo 2", cursive, sans-serif'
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
        {BANNERS.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-[800ms] ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
            aria-hidden={index !== currentIndex}
          >
            <Image
              src={banner.src}
              alt={banner.alt}
              fill
              className="object-cover object-center"
              priority={index === 0}
              sizes="100vw"
            />
            
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent pointer-events-none" />
            
            {/* Cute Puffy Text Overlay - Mimicking Uni Seoul */}
            <div className="absolute top-16 md:top-24 left-0 right-0 px-6 flex flex-col items-center text-center z-20">
              <h2 
                className="font-black text-3xl md:text-5xl lg:text-6xl max-w-2xl mx-auto leading-tight"
                style={{ 
                  color: banner.textColor,
                  WebkitTextStroke: `2px ${banner.strokeColor}`, 
                  textShadow: `3px 3px 0px rgba(0,0,0,0.1), -1px -1px 0 ${banner.strokeColor}, 1px -1px 0 ${banner.strokeColor}, -1px 1px 0 ${banner.strokeColor}, 1px 1px 0 ${banner.strokeColor}`,
                  fontFamily: banner.fontFamily
                }}
              >
                {banner.title}
              </h2>
              <Link
                href={banner.href}
                className="mt-6 md:mt-8 inline-flex items-center justify-center bg-white border-2 border-[#00A896] text-[#00A896] px-8 py-3 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-[#00A896] hover:text-white transition-all duration-300 shadow-sm"
              >
                {banner.cta}
              </Link>
            </div>
          </div>
        ))}

        {/* Minimal Dot Indicators (Bottom Center) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white w-6" : "bg-white/60 hover:bg-white/80 w-1.5"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
