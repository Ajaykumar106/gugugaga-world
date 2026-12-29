"use client";

import React, { useState } from 'react';

import WavyMarquee from './WavyMarquee';

export default function ProductVideoCard() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      <WavyMarquee />
      <section className="py-12 md:py-16 mt-4">
        <div className="text-center mb-8">
          <h2 className="font-display-lg text-3xl text-elegant-charcoal font-black uppercase tracking-wider mb-2">
            Product Live Review
          </h2>
          <p className="text-elegant-charcoal/70">Watch our real product showcase videos.</p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto aspect-video bg-gray-100 rounded-3xl overflow-hidden shadow-lg border-4 border-white cursor-pointer group" onClick={() => setIsPlaying(!isPlaying)}>
        
        {/* Placeholder Gradient Background (acts as video poster) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#A1C9F1] to-[#FCAEAE] transition-transform duration-700 group-hover:scale-105"></div>

        {!isPlaying ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white p-6">
            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-7xl md:text-8xl drop-shadow-lg mb-4 animate-pulse">play_circle</span>
            <span className="font-bold tracking-widest uppercase text-sm md:text-base drop-shadow-md">Play Video</span>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white flex-col">
            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-5xl mb-4">movie</span>
            <p className="font-bold uppercase tracking-widest text-center px-4">
              Upload your .mp4 product video here!
            </p>
            <p className="text-sm mt-2 text-white/60">(Update src in ProductVideoCard.tsx)</p>
          </div>
        )}
      </div>
    </section>
    </>
  );
}
