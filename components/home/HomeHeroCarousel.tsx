"use client";

import React, { useState, useEffect } from 'react';

const BANNERS = [
  {
    id: 1,
    image: "/images/hero_banner_1.png",
    alt: "Gugugaga World Kawaii Plushies",
    title: "KAWAII VIBES ONLY",
    subtitle: "New Premium Collection Drop",
    cta: "SHOP NOW",
    href: "/collections/all"
  },
  {
    id: 2,
    image: "/images/hero_banner_2.png",
    alt: "Gugugaga World Aesthetic Room",
    title: "AESTHETIC LIVING",
    subtitle: "Transform your space with our plushies",
    cta: "DISCOVER",
    href: "/collections/all"
  }
];

export default function HomeHeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, 5000); // Slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <section className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden bg-elegant-charcoal">
      {/* Slides */}
      {BANNERS.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={banner.image}
            alt={banner.alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-32 px-6 md:px-16 lg:px-24 max-w-container-max-width mx-auto">
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-headline-md text-white font-bold tracking-tight mb-4 drop-shadow-lg transform translate-y-4 animate-fade-in-up">
              {banner.title}
            </h2>
            <p className="text-lg md:text-2xl text-white/90 font-body-md mb-8 max-w-2xl drop-shadow-md delay-100 animate-fade-in-up">
              {banner.subtitle}
            </p>
            <a 
              href={banner.href}
              className="inline-flex items-center justify-center bg-white text-elegant-charcoal px-8 py-4 rounded-full font-bold text-sm md:text-base tracking-widest hover:bg-digital-lavender hover:text-white transition-colors duration-300 w-fit delay-200 animate-fade-in-up shadow-xl"
            >
              {banner.cta}
            </a>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button 
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-all z-20"
        aria-label="Previous slide"
      >
        <span className="material-symbols-outlined text-3xl">chevron_left</span>
      </button>
      <button 
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm flex items-center justify-center text-white transition-all z-20"
        aria-label="Next slide"
      >
        <span className="material-symbols-outlined text-3xl">chevron_right</span>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {BANNERS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
