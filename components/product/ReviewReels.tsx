import React from 'react';

const REELS = [
  {
    id: 1,
    videoSrc: "", // User to add video later
    poster: "/images/penguin_lifestyle_hero.png",
    username: "@penguin_stays",
  },
  {
    id: 2,
    videoSrc: "",
    poster: "/images/cute_penguin_hero.png",
    username: "@minimalist_vibes",
  },
  {
    id: 3,
    videoSrc: "",
    poster: "/images/penguin_premium_plush_hero.png",
    username: "@dreamy_interiors",
  },
  {
    id: 4,
    videoSrc: "",
    poster: "/images/penguin_apparel_hero.png",
    username: "@aesthetic_collector",
  },
  {
    id: 5,
    videoSrc: "",
    poster: "/images/uni_hero_1.png",
    username: "@gugu_lovers",
  },
];

export default function ReviewReels() {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      {/* Title */}
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12 text-center md:text-left flex justify-center">
        <h2 className="font-display-lg text-2xl md:text-3xl lg:text-4xl text-elegant-charcoal font-bold uppercase tracking-wide">
          GUGU GAGA IN ACTION
        </h2>
      </div>

      {/* Reel Cards — Horizontal Scroll */}
      <div className="flex gap-4 md:gap-5 overflow-x-auto pl-6 pr-4 md:px-margin-desktop md:justify-center pb-6 hide-scrollbar snap-x snap-mandatory scroll-pl-6 md:scroll-pl-margin-desktop">
        {REELS.map((reel) => (
          <div
            key={reel.id}
            className="relative w-[160px] md:w-[180px] lg:w-[200px] flex-none aspect-[9/16] rounded-2xl md:rounded-[2rem] overflow-hidden snap-start cursor-pointer group bg-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Video or Image Poster */}
            {reel.videoSrc ? (
              <video 
                src={reel.videoSrc}
                poster={reel.poster}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                muted
                loop
                playsInline
                onMouseOver={(e) => e.currentTarget.play()}
                onMouseOut={(e) => e.currentTarget.pause()}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={`Reel by ${reel.username}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={reel.poster}
              />
            )}

            {/* Play Button Overlay — CSS hover only */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
              </div>
            </div>

            {/* Brand Badge — Bottom Left */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                <span className="text-xs font-bold text-elegant-charcoal tracking-wide">
                  {reel.username}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
