"use client";

import React from 'react';

const REVIEWS = [
  {
    id: 1,
    image: "/images/cute_penguin_hero.png",
    name: "Maria M.",
    stars: 5,
    text: "I bought this for my 4-year-old daughter and she refuses to sleep without it now. The quality is incredible—no loose threads, and it's survived three trips through the washing machine without losing its shape. Worth every penny!",
  },
  {
    id: 2,
    image: "/images/penguin_lifestyle_hero.png",
    name: "Snigdha K.",
    stars: 5,
    text: "Honestly, I'm a 24-year-old adult and I bought the penguin plushie for my own desk setup. The aesthetic is so calming and it's perfectly squishy. It shipped way faster than I expected too. 10/10 recommend.",
  },
  {
    id: 3,
    image: "/images/penguin_premium_plush_hero.png",
    name: "Ananya R.",
    stars: 5,
    text: "Got this as a gift for my best friend's birthday. The packaging was so premium, it felt like opening a luxury item. She absolutely adored the little Capybara towel that came with it!",
  },
  {
    id: 4,
    image: "/images/kawaii_penguin_lifestyle.png",
    name: "James T.",
    stars: 4,
    text: "Super cute plushie and the quality is really good. Took about 10 days to arrive which is slightly longer than expected, but the product itself is exactly as shown. My girlfriend loved it.",
  },
  {
    id: 5,
    image: "/images/cute_penguin_hero.png",
    name: "Priya S.",
    stars: 5,
    text: "This is my third order from Gugu Gaga World! I now have the penguin, the capybara, and the duck. They're all consistently soft and well-made. The attention to detail is what keeps me coming back.",
  },
  {
    id: 6,
    image: "/images/penguin_premium_plush_hero.png",
    name: "Sophie L.",
    stars: 5,
    text: "I'm a kindergarten teacher and I bought 5 of these for my classroom reading corner. The kids fight over who gets the penguin first every morning! Absolutely adorable and very durable.",
  },
  {
    id: 7,
    image: "/images/kawaii_penguin_room.png",
    name: "Tomas R.",
    stars: 4,
    text: "Really nice quality for the price. The colors are vibrant and it looks great on my shelf. Only giving 4 stars because I wish there were more color options available. Will definitely order again when new designs drop!",
  },
  {
    id: 8,
    image: "/images/penguin_lifestyle_hero.png",
    name: "Emily W.",
    stars: 5,
    text: "Ordered the plushie as a Valentine's Day gift for my boyfriend (yes, guys love plushies too!) and he keeps it on his gaming chair. The material is so premium — way better than what you'd find at a regular store.",
  },
  {
    id: 9,
    image: "/images/cute_penguin_hero.png",
    name: "Aditya P.",
    stars: 5,
    text: "Placed my order on Monday, got it by Friday — impressive for international shipping! The plushie is exactly what I expected from the photos. No complaints at all. Already recommended to friends.",
  },
  {
    id: 10,
    image: "/images/penguin_premium_plush_hero.png",
    name: "Luna C.",
    stars: 5,
    text: "I collect kawaii plushies from different brands and Gugu Gaga's quality genuinely rivals brands that cost 3x more. The stitching, the fill density, the facial expression — everything is perfect.",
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
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 400; // Roughly one review card width
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="pt-6 pb-12 md:pt-10 md:pb-20 bg-white overflow-hidden">
      {/* Title Section */}
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12">
        <p className="text-sm md:text-base font-bold text-gray-500 uppercase tracking-[0.15em] mb-2">
          REAL STORIES FROM OUR CUSTOMERS
        </p>
        <h2 className="font-display-lg text-2xl md:text-4xl lg:text-5xl text-elegant-charcoal font-normal uppercase tracking-wide">
          WHAT OUR CUSTOMERS SAY
        </h2>
      </div>

      {/* Review Cards — Horizontal Scroll */}
      <div className="relative group max-w-container-max-width mx-auto">
        {/* Left Arrow */}
        <button
          onClick={() => scrollBy('left')}
          className={`hidden md:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-all ${
            !canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-label="Scroll left"
        >
          <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-2xl">chevron_left</span>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scrollBy('right')}
          className={`hidden md:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-all ${
            !canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-label="Scroll right"
        >
          <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-2xl">chevron_right</span>
        </button>

        <div 
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-4 md:gap-6 overflow-x-auto pl-6 pr-4 md:px-margin-desktop pb-6 hide-scrollbar snap-x snap-mandatory scroll-pl-6 md:scroll-pl-margin-desktop"
        >
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="min-w-[240px] md:min-w-[400px] lg:min-w-[500px] w-[240px] md:w-[400px] flex-none bg-white rounded-[2rem] border border-gray-100 overflow-hidden flex flex-col md:flex-row snap-start hover:shadow-md transition-shadow duration-300 group"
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
              <div className="w-full md:w-3/5 flex flex-col justify-center p-4 md:p-6 lg:p-8">
                <StarRating count={review.stars} />

                <p className="mt-3 text-xs md:text-sm font-normal text-elegant-charcoal/85 uppercase tracking-wider leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>

                <p className="mt-4 md:mt-6 text-xs md:text-sm font-bold text-digital-lavender uppercase tracking-[0.15em]">
                  {review.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
