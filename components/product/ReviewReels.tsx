'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const REELS = [
  { id: 1, youtubeId: "-YAHs35ybOc", title: "Gugu Gaga Unboxing" },
  { id: 2, youtubeId: "-WY7e113ryY", title: "Gugu Gaga Review" },
  { id: 3, youtubeId: "KM1i5aawotI", title: "Gugu Gaga Collection" },
  { id: 4, youtubeId: "2Vt1h_vVH18", title: "Gugu Gaga World" },
];

export default function ReviewReels() {
  const [playingId, setPlayingId] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      {/* Title */}
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12 text-center">
        <h2 className="font-display-lg text-2xl md:text-4xl lg:text-5xl text-elegant-charcoal font-black uppercase tracking-wide">
          ENJOY GUGU GAGA CONTENT
        </h2>
        <p className="font-body-md text-elegant-charcoal/60 mt-3 max-w-xl mx-auto">
          Watch our latest product showcases and reviews
        </p>
      </div>

      {/* Video Cards — Horizontal Scroll, 16:9 ratio */}
      <div className="flex gap-4 md:gap-6 overflow-x-auto pl-6 pr-4 md:px-margin-desktop md:justify-center pb-6 hide-scrollbar snap-x snap-mandatory scroll-pl-6 md:scroll-pl-margin-desktop">
        {REELS.map((reel) => (
          <div
            key={reel.id}
            className="relative w-[300px] md:w-[400px] lg:w-[480px] flex-none aspect-video rounded-2xl md:rounded-[2rem] overflow-hidden snap-start cursor-pointer group bg-gray-100 shadow-md hover:shadow-xl transition-shadow border-[4px] border-white"
          >
            {playingId === reel.id ? (
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${reel.youtubeId}?autoplay=1&loop=1&playlist=${reel.youtubeId}&mute=0&controls=1&modestbranding=1&rel=0`}
                title={reel.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              ></iframe>
            ) : (
              <button
                type="button"
                aria-label={`Play ${reel.title}`}
                onClick={() => setPlayingId(reel.id)}
                className="relative w-full h-full block"
              >
                <Image
                  src={`https://img.youtube.com/vi/${reel.youtubeId}/maxresdefault.jpg`}
                  alt={reel.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 300px, (max-width: 1024px) 400px, 480px"
                  unoptimized
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
