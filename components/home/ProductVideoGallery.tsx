"use client";

import React from 'react';

const VIDEOS = [
  { id: 1, ytid: 'ZEHuoq6i-vs' },
  { id: 2, ytid: 'fs-W5jsPJ48' },
  { id: 3, ytid: '31jw3lyb_MI' },
  { id: 4, ytid: 'ZLqkKXaynIY' },
  { id: 5, ytid: 'vwUDl5P1v_4' },
];

export default function ProductVideoGallery() {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="w-full max-w-full mx-auto px-0">
        <div className="text-center mb-10 px-4">
          <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-4">
            VIRAL ON SHORTS
          </h2>
          <p className="font-body-md text-elegant-charcoal/70 max-w-2xl mx-auto">
            See our cutest plushies in action!
          </p>
        </div>

        <div className="flex overflow-x-auto gap-4 md:gap-8 pb-8 snap-x snap-mandatory hide-scrollbar justify-start xl:justify-center px-6">
          {VIDEOS.map((video) => (
            <div key={video.id} className="group relative flex-shrink-0 w-[260px] md:w-[320px] aspect-[9/16] bg-black rounded-[2rem] overflow-hidden shadow-lg snap-center border-[6px] border-white">
              <iframe
                className="absolute inset-0 w-full h-full pointer-events-auto"
                src={`https://www.youtube.com/embed/${video.ytid}?autoplay=0&loop=1&playlist=${video.ytid}&controls=1&mute=0&rel=0&modestbranding=1`}
                title="YouTube Shorts"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
