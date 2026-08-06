"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const VIDEOS = [
  { id: 1, ytid: 'ZEHuoq6i-vs' },
  { id: 2, ytid: 'fs-W5jsPJ48' },
  { id: 3, ytid: '31jw3lyb_MI' },
  { id: 4, ytid: 'ZLqkKXaynIY' },
  { id: 5, ytid: 'vwUDl5P1v_4' },
];

export default function ProductVideoGallery() {
  const [playingId, setPlayingId] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="w-full max-w-full mx-auto px-0">
        <div className="text-center mb-10 px-4">
          <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-4">
            WATCH TRENDINGS & SHOP
          </h2>
          <p className="font-body-md text-elegant-charcoal/70 max-w-2xl mx-auto">
            Trending plushies everyone&apos;s loving right now!
          </p>
        </div>

        <div className="flex overflow-x-auto gap-4 md:gap-8 pb-8 snap-x snap-mandatory hide-scrollbar justify-start xl:justify-center px-6">
          {VIDEOS.map((video) => (
            <div key={video.id} className="group relative flex-shrink-0 w-[180px] md:w-[260px] aspect-[9/16] bg-black rounded-2xl md:rounded-[2rem] overflow-hidden shadow-lg snap-center border-[4px] md:border-[6px] border-white">
              {playingId === video.id ? (
                <iframe
                  className="absolute inset-0 w-full h-full pointer-events-auto"
                  src={`https://www.youtube.com/embed/${video.ytid}?autoplay=1&loop=1&playlist=${video.ytid}&controls=1&mute=0&rel=0&modestbranding=1`}
                  title="YouTube Shorts"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <button
                  type="button"
                  aria-label="Play video"
                  onClick={() => setPlayingId(video.id)}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={`https://img.youtube.com/vi/${video.ytid}/hqdefault.jpg`}
                    alt="YouTube Shorts thumbnail"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 260px, 320px"
                    unoptimized
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-black/60 rounded-full flex items-center justify-center group-hover:bg-black/80 transition-colors">
                      <svg className="w-6 h-6 md:w-7 md:h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
