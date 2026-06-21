import React from 'react';

const REELS = [
  {
    id: 1,
    image: "/images/penguin_lifestyle_hero.png",
    username: "@penguin_stays",
  },
  {
    id: 2,
    image: "/images/cute_penguin_hero.png",
    username: "@minimalist_vibes",
  },
  {
    id: 3,
    image: "/images/penguin_premium_plush_hero.png",
    username: "@dreamy_interiors",
  },
  {
    id: 4,
    image: "/images/penguin_apparel_hero.png",
    username: "@aesthetic_collector",
  },
];

export default function ReviewReels() {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      {/* Title */}
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12">
        <h2 className="font-display-lg text-3xl md:text-5xl lg:text-6xl text-elegant-charcoal font-bold uppercase tracking-wide text-center md:text-left">
          GUGU GAGA IN ACTION
        </h2>
      </div>

      {/* Reel Cards — Horizontal Scroll */}
      <div className="flex gap-4 md:gap-5 overflow-x-auto pl-6 pr-4 md:pl-12 md:pr-margin-desktop pb-6 hide-scrollbar snap-x snap-mandatory scroll-pl-6 md:scroll-pl-12">
        {REELS.map((reel) => (
          <div
            key={reel.id}
            className="relative min-w-[100px] md:min-w-[150px] lg:min-w-[180px] aspect-[3/4] md:aspect-[9/16] rounded-2xl md:rounded-[2rem] overflow-hidden snap-start cursor-pointer group flex-shrink-0 bg-gray-100"
          >
            {/* Image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={`Reel by ${reel.username}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src={reel.image}
            />

            {/* Play Button Overlay — CSS hover only */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center">
                <svg className="w-7 h-7 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Brand Badge — Top Left */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
              <span className="w-5 h-5 rounded-full bg-digital-lavender flex items-center justify-center text-white text-[10px] font-bold leading-none">
                G
              </span>
              <span className="text-xs font-bold text-elegant-charcoal tracking-wide">
                Gugu Gaga
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
