"use client";

import React from 'react';

const REVIEWS = [
  {
    id: 1,
    image: "/images/cute_penguin_hero.png",
    name: "MARIA MIZE",
    stars: 5,
    text: "SUCH A DREAMY STORE! EVERY CORNER IS INSTAGRAM-WORTHY AND THE COLLECTION IS BEYOND ADORABLE. GUGU GAGA TRULY BRINGS KAWAII VIBES!",
  },
  {
    id: 2,
    image: "/images/penguin_lifestyle_hero.png",
    name: "SNIGDA",
    stars: 5,
    text: "I HAD THE BEST SHOPPING EXPERIENCE HERE. CUTE PRODUCTS, FAST DELIVERY AND THE PACKAGING WAS THE CHERRY ON TOP. MUST BUY!",
  },
  {
    id: 3,
    image: "/images/penguin_premium_plush_hero.png",
    name: "ANANYA",
    stars: 5,
    text: "THE PLUSHIES ARE SO SOFT AND HUGGABLE. PERFECT GIFT FOR MY LITTLE SISTER AND HONESTLY I KEPT ONE FOR MYSELF TOO!",
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <svg
        key={i}
        className="w-4 h-4 md:w-5 md:h-5 text-amber-400"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function HappyCuties() {
  return (
    <section className="pt-6 pb-12 md:pt-10 md:pb-20 bg-white overflow-hidden">
      {/* Title Section */}
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12">
        <p className="text-sm md:text-base font-bold text-gray-500 uppercase tracking-[0.15em] mb-2">
          4.9 STARS | 20K+ CUSTOMERS
        </p>
        <h2 className="font-display-lg text-2xl md:text-4xl lg:text-5xl text-elegant-charcoal font-normal uppercase tracking-wide">
          300 + HAPPY CUTIES
        </h2>
      </div>

      {/* Review Cards — Horizontal Scroll */}
      <div className="flex gap-4 md:gap-6 overflow-x-auto pl-6 pr-4 md:pl-12 md:pr-margin-desktop pb-6 hide-scrollbar snap-x snap-mandatory scroll-pl-6 md:scroll-pl-12">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="min-w-[320px] md:min-w-[500px] lg:min-w-[560px] bg-white rounded-3xl border border-gray-200 overflow-hidden flex flex-col md:flex-row snap-start hover:shadow-xl transition-shadow duration-300 group"
          >
            {/* Left — Image */}
            <div className="w-full md:w-2/5 aspect-square md:aspect-auto relative overflow-hidden bg-gray-50 flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={review.image}
                alt={review.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right — Content */}
            <div className="w-full md:w-3/5 flex flex-col justify-center p-5 md:p-7 lg:p-8">
              <StarRating count={review.stars} />

              <p className="mt-4 text-sm md:text-[15px] font-normal text-elegant-charcoal/85 uppercase tracking-wider leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>

              <p className="mt-5 md:mt-6 text-sm font-bold text-digital-lavender uppercase tracking-[0.15em]">
                {review.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
