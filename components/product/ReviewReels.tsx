import React from 'react';

const REELS = [
  {
    id: 1,
    youtubeId: "ZEHuoq6i-vs",
    username: "@gugugaga",
  },
  {
    id: 2,
    youtubeId: "fs-W5jsPJ48",
    username: "@gugugaga",
  },
  {
    id: 3,
    youtubeId: "31jw3lyb_MI",
    username: "@gugugaga",
  },
  {
    id: 4,
    youtubeId: "ZLqkKXaynIY",
    username: "@gugugaga",
  },
  {
    id: 5,
    youtubeId: "vwUDl5P1v_4",
    username: "@gugugaga",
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
            className="relative w-[280px] md:w-[320px] lg:w-[400px] flex-none aspect-[4/3] rounded-2xl md:rounded-[2rem] overflow-hidden snap-start cursor-pointer group bg-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* YouTube Embed */}
            <div className="w-full h-full">
              <iframe 
                width="100%" 
                height="100%" 
                src={`https://www.youtube.com/embed/${reel.youtubeId}?autoplay=0&loop=1&playlist=${reel.youtubeId}&mute=1&controls=0&modestbranding=1&rel=0`} 
                title="YouTube short player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full object-cover rounded-2xl md:rounded-[2rem] pointer-events-auto"
              ></iframe>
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
