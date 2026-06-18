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
    <section className="relative w-full h-[65vh] md:h-[75vh] bg-warm-cream overflow-hidden flex items-center">
      
      {/* Background Image & Soft Gradient Overlays */}
      <div className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}>
        <img 
          src={slide.image} 
          alt={slide.title} 
          className="absolute inset-0 w-full h-full object-cover object-[center_top] md:object-[center_center] z-0" 
        />
        {/* Soft fading gradient to make text readable without being dark */}
        <div className="absolute inset-0 bg-white/40 md:bg-gradient-to-r md:from-white/90 md:via-white/50 md:to-transparent z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-end md:justify-start pt-0 pb-16 md:pb-0 md:pt-[25vh] px-4 md:px-margin-desktop w-full max-w-container-max-width mx-auto">
        <div 
          className={`w-full md:max-w-xl lg:max-w-2xl text-left transition-all duration-500 transform ${isTransitioning ? 'opacity-0 translate-y-4 md:translate-x-[-20px] md:translate-y-0' : 'opacity-100 translate-y-0 md:translate-x-0'} bg-white/80 md:bg-transparent p-6 md:p-0 rounded-3xl backdrop-blur-sm md:backdrop-blur-none`}
        >
          <h1 className="font-display-lg text-3xl md:text-6xl text-elegant-charcoal mb-2 leading-tight uppercase">
            {slide.title}
          </h1>
          <h2 className="font-headline-md text-lg md:text-2xl text-digital-lavender mb-4 uppercase tracking-widest">
            {slide.subtitle}
          </h2>
          
          <div className="flex items-center gap-2 mb-6 text-xs md:text-sm font-bold text-elegant-charcoal/70">
            {slide.tags.map((tag, idx) => (
              <React.Fragment key={idx}>
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">{tag}</span>
              </React.Fragment>
            ))}
          </div>

          <p className="font-body-md text-sm md:text-lg text-elegant-charcoal/80 mb-8 line-clamp-3 md:line-clamp-4 max-w-xl">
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
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-4 md:left-margin-desktop z-30 flex gap-2">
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
