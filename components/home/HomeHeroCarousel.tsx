"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const BANNERS = [
  { 
    id: 1, src: "/images/image1.jpeg", alt: "Gugu Gaga Mascot", href: "/collections",
    title: "Meet your new favorite companions!",
    cta: "SHOP NOW",
    textColor: "#FF85A1", // Pink
    strokeColor: "white",
    fontFamily: '"Comic Sans MS", "Baloo 2", cursive, sans-serif'
  },
  { 
    id: 2, src: "/images/image2.jpeg", alt: "Cute Penguin", href: "/collections",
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
    id: 4, src: "/images/plushie_bed_hero.png", alt: "Cozy Plushies", href: "/collections",
    title: "Make your room the coziest place on earth",
    cta: "EXPLORE",
    textColor: "#FFB74D", // Orange
    strokeColor: "white",
    fontFamily: 'var(--font-fredoka), "Fredoka One", cursive'
  },
  { 
    id: 5, src: "/images/kawaii_flatlay_hero.png", alt: "Kawaii Essentials", href: "/collections",
    title: "Elevate your aesthetic with premium kawaii essentials",
    cta: "SHOP GIFTS",
    textColor: "#FF85A1", // Pink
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
            
            {/* Bright overlay for a clean white look */}
            <div className="absolute inset-0 bg-white/10 pointer-events-none" />
            

          </div>
        ))}

        {/* Shop Now Button (Bottom Center) */}
        <div className="absolute bottom-16 left-0 right-0 flex justify-center z-20">
          <Link
            href="/collections/all"
            className="px-10 py-4 bg-white/90 backdrop-blur-md text-elegant-charcoal rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-elegant-charcoal hover:text-white transition-all duration-300 shadow-lg hover:scale-105"
          >
            Shop Now
          </Link>
        </div>

        {/* Minimal Dot Indicators (Bottom Center) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white w-8" : "bg-white/60 hover:bg-white/90 w-2"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
