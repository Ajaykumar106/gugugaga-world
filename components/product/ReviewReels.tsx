'use client';

import React, { useState } from 'react';
import Image from 'next/image';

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
  const [playingId, setPlayingId] = useState<number | null>(null);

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
            {/* YouTube Embed — Lazy Loaded */}
            <div className="w-full h-full">
              {playingId === reel.id ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${reel.youtubeId}?autoplay=1&loop=1&playlist=${reel.youtubeId}&mute=0&controls=1&modestbranding=1&rel=0`}
                  title="YouTube short player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full object-cover rounded-2xl md:rounded-[2rem] pointer-events-auto"
                ></iframe>
              ) : (
                <button
                  type="button"
                  aria-label={`Play video by ${reel.username}`}
                  onClick={() => setPlayingId(reel.id)}
                  className="relative w-full h-full block"
                >
                  <Image
                    src={`https://img.youtube.com/vi/${reel.youtubeId}/hqdefault.jpg`}
                    alt={`Video thumbnail by ${reel.username}`}
                    fill
                    className="object-cover rounded-2xl md:rounded-[2rem]"
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 400px"
                    unoptimized
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-black/60 rounded-full flex items-center justify-center group-hover:bg-black/80 transition-colors">
                      <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* Brand Badge — Bottom Left */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 pointer-events-none">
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
