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
    <section className="relative w-full h-[65vh] md:h-[75vh] bg-[#070b12] overflow-hidden flex items-center">
      
      {/* Desktop Layout: Split View. Mobile Layout: Stacked/Absolute overlay */}
      <div className="absolute inset-0 w-full h-full flex">
        {/* Left Side (Dark background for text) */}
        <div className="w-full md:w-[45%] h-full bg-[#070b12] z-10 relative">
          {/* Gradient to seamlessly blend into the image on desktop */}
          <div className="hidden md:block absolute top-0 -right-32 bottom-0 w-32 bg-gradient-to-r from-[#070b12] to-transparent z-10"></div>
        </div>
        
        {/* Right Side (Image Container) */}
        <div className="absolute inset-0 md:relative md:w-[55%] h-full z-0 overflow-hidden">
          <div className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}>
            {/* Mobile gradient overlay for text readability */}
            <div className="md:hidden absolute inset-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/80 to-transparent z-10"></div>
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="absolute inset-0 w-full h-full object-cover object-center md:object-[center_center] z-0" 
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-end md:justify-center px-4 pb-16 md:pb-0 md:px-margin-desktop w-full max-w-container-max-width mx-auto">
        <div 
          className={`w-full md:max-w-xl lg:max-w-2xl text-left transition-all duration-500 transform ${isTransitioning ? 'opacity-0 translate-y-4 md:translate-x-[-20px] md:translate-y-0' : 'opacity-100 translate-y-0 md:translate-x-0'}`}
        >
          <h1 className="font-display-lg text-4xl md:text-6xl text-white mb-2 leading-tight font-bold tracking-wide uppercase">
            {slide.title}
          </h1>
          <h2 className="text-xl md:text-2xl text-white/80 font-bold mb-4 uppercase tracking-wider">
            {slide.subtitle}
          </h2>
          
          <div className="flex items-center gap-2 mb-6 text-xs md:text-sm font-bold text-white/70">
            {slide.tags.map((tag, idx) => (
              <React.Fragment key={idx}>
                <span className="px-2 py-1 bg-white/10 rounded border border-white/20">{tag}</span>
                {idx < slide.tags.length - 1 && <span className="text-white/30">•</span>}
              </React.Fragment>
            ))}
          </div>

          <p className="font-body-lg text-base md:text-lg text-white/80 mb-8 line-clamp-3 md:line-clamp-4 max-w-xl">
            {slide.description}
          </p>
          
          <Link 
            href={slide.link} 
            className="inline-flex items-center justify-center gap-2 bg-[#00b0f0] text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-[#0090c0] transition-colors shadow-[0_0_15px_rgba(0,176,240,0.4)]"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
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
            className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-[#00b0f0]' : 'w-2 bg-white/30 hover:bg-white/60'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
