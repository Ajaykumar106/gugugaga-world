"use client";

import React from 'react';

export default function HappyCuties() {
  const reviews = [
    {
      id: 1,
      image: "/images/hero.png",
      name: "MARIA MIZE",
      stars: 5,
      text: `"SUCH A DREAMY STORE! EVERY CORNER IS INSTAGRAM-WORTHY AND THE COLLECTION IS BEYOND ADORABLE. GUGUGAGA TRULY BRINGS KAWAII VIBES TO INDIA!"`
    },
    {
      id: 2,
      image: "/images/lifestyle.png",
      name: "SNIGDA",
      stars: 5,
      text: `"I HAD THE BEST SHOPPING EXPERIENCE HERE. CUTE PRODUCTS, FRIENDLY STAFF AND THE PHOTOBOOTH WAS THE CHERRY ON TOP. MUST VISIT!"`
    },
    {
      id: 3,
      image: "/images/texture.png",
      name: "ANANYA",
      stars: 5,
      text: `"THE PLUSHIES ARE SO SOFT AND HUGGABLE. PERFECT GIFT FOR MY LITTLE SISTER AND HONESTLY I KEPT ONE FOR MYSELF TOO!"`
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden border-t border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-bold text-elegant-charcoal/60 uppercase tracking-wider">4.9 STARS | 20K+ CUSTOMERS</p>
          <div className="flex justify-between items-end">
            <h2 className="font-headline-md text-3xl md:text-5xl text-elegant-charcoal font-bold uppercase tracking-wider">
              300 + HAPPY CUTIES
            </h2>
            {/* Cute cloud icon decoration (similar to Uniseoul) */}
            <div className="hidden md:block w-20 h-16 bg-warm-cream rounded-full relative shadow-sm flex items-center justify-center">
              <span className="text-2xl">☁️</span>
              <span className="absolute -bottom-2 text-xl">✨</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 md:gap-6 overflow-x-auto px-4 md:px-margin-desktop pb-8 hide-scrollbar snap-x">
        {reviews.map((review) => (
          <div key={review.id} className="min-w-[300px] md:min-w-[450px] bg-white rounded-3xl border border-outline-variant/50 p-3 md:p-4 flex flex-col md:flex-row gap-4 md:gap-6 snap-start shadow-sm hover:shadow-md transition-shadow">
            {/* Image side */}
            <div className="w-full md:w-2/5 aspect-square rounded-2xl overflow-hidden bg-surface-container-low shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
            </div>
            {/* Content side */}
            <div className="w-full md:w-3/5 flex flex-col justify-center py-2 md:py-4 pr-2">
              <div className="flex text-[#F59E0B] text-xl mb-3">
                {Array.from({ length: review.stars }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="font-body-md text-sm md:text-base text-elegant-charcoal/90 uppercase tracking-wider mb-6 font-bold leading-relaxed">
                {review.text}
              </p>
              <p className="font-headline-md text-digital-lavender font-bold mt-auto uppercase tracking-wider">
                {review.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
