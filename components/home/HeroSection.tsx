"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    title: "PREMIUM PENGUIN PLUSHIES",
    subtitle: "SEASON 2026",
    tags: ["PREMIUM", "HD QUALITY", "NEW ARRIVAL"],
    description: "Discover the softest, highest-quality penguin companions. When comfort is needed most, our exceptional plushies join forces to bring you warmth and joy. Experience the ultimate emotional support companion.",
    image: "/images/penguin_premium_plush_hero.png",
    link: "/collections?category=Plushies",
    buttonText: "SHOP PLUSHIES"
  },
  {
    id: 2,
    title: "EMPEROR PENGUIN APPAREL",
    subtitle: "WINTER COLLECTION",
    tags: ["COZY", "100% COTTON", "STYLISH"],
    description: "Stay warm with our exclusive penguin-themed apparel. From stylish hoodies to comfortable everyday wear, embrace the penguin waddle wherever you go with our new winter collection.",
    image: "/images/penguin_apparel_hero.png",
    link: "/collections?category=Apparel",
    buttonText: "SHOP APPAREL"
  },
  {
    id: 3,
    title: "EXCLUSIVE KEYCHAINS",
    subtitle: "LIMITED EDITION",
    tags: ["CUTE", "ACCESSORY", "GIFT"],
    description: "Take your little penguin friend everywhere. Our premium crafted keychains are the perfect small gift for yourself or a loved one. Detailed, adorable, and built to last.",
    image: "/images/penguin_keychain_hero.png",
    link: "/collections",
    buttonText: "SHOP ACCESSORIES"
  },
  {
    id: 4,
    title: "THE LIFESTYLE COLLECTION",
    subtitle: "FOR YOUR SANCTUARY",
    tags: ["COZY", "COMFORT", "AESTHETIC"],
    description: "Transform your bedroom or living space into a relaxing sanctuary. Our fluffy penguin companions double as the perfect decorative pieces and comforting pillows.",
    image: "/images/penguin_lifestyle_hero.png",
    link: "/collections",
    buttonText: "EXPLORE COLLECTION"
  },
  {
    id: 5,
    title: "THE PERFECT GIFT",
    subtitle: "NEW ARRIVALS",
    tags: ["GIFT BOX", "SURPRISE", "JOY"],
    description: "Looking for a unique present? Surprise your loved ones with an unforgettable emotional support companion. Beautifully packaged and ready to bring a smile.",
    image: "/images/penguin_gifts_hero.png",
    link: "/collections",
    buttonText: "SHOP GIFTS"
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsTransitioning(false);
      }, 300); // fade out duration
    }, 5000); // 5 seconds per slide

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 300);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[65vh] md:min-h-[75vh] bg-warm-cream overflow-hidden flex items-center justify-center">
      
      {/* Content wrapper: 2-column grid */}
      <div className="relative z-20 w-full max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-12 md:py-0 flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
        
        {/* Left Side: Text Content */}
        <div 
          className={`flex-1 w-full text-center md:text-left transition-all duration-500 transform ${isTransitioning ? 'opacity-0 translate-y-4 md:translate-x-[-20px] md:translate-y-0' : 'opacity-100 translate-y-0 md:translate-x-0'} flex flex-col items-center md:items-start`}
        >
          <h1 className="font-display-lg text-4xl md:text-6xl text-elegant-charcoal mb-4 leading-tight uppercase">
            {slide.title}
          </h1>
          <h2 className="font-headline-md text-xl md:text-2xl text-digital-lavender mb-6 uppercase tracking-widest">
            {slide.subtitle}
          </h2>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6 text-xs md:text-sm font-bold text-elegant-charcoal/70">
            {slide.tags.map((tag, idx) => (
              <span key={idx} className="px-4 py-1.5 bg-white rounded-full shadow-sm border border-outline-variant/30 text-elegant-charcoal">
                {tag}
              </span>
            ))}
          </div>

          <p className="font-body-md text-base md:text-lg text-elegant-charcoal/80 mb-8 line-clamp-3 md:line-clamp-4 max-w-xl mx-auto md:mx-0">
            {slide.description}
          </p>
          
          <Link 
            href={slide.link} 
            className="inline-flex items-center justify-center gap-2 bg-digital-lavender text-white font-headline-md text-lg px-8 py-4 rounded-full hover:opacity-90 transition-all shadow-md hover:shadow-lg"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
            {slide.buttonText}
          </Link>
        </div>

        {/* Right Side: Image (Full view) */}
        <div className={`flex-1 w-full h-[40vh] md:h-[60vh] relative transition-opacity duration-700 ease-in-out ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="absolute inset-0 w-full h-full object-contain object-center z-0 drop-shadow-2xl" 
          />
        </div>

      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-margin-desktop md:translate-x-0 z-30 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-digital-lavender' : 'w-2 bg-elegant-charcoal/20 hover:bg-elegant-charcoal/40'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
