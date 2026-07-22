"use client";

import React from 'react';

const CATEGORIES = [
  "PLUSHIES",
  "KAWAII",
  "NEW IN",
  "TRENDING",
  "GUGU GAGA WORLD",
  "GUGU GAGA @GuguGagaCN",
  "HOME DECOR",
  "CUTE GIFTS",
];

export default function MarqueeBanner() {
  return (
    <div className="w-full bg-[#1a365d] py-8 overflow-hidden border-y border-blue-900 shadow-inner">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-6 text-center">
        <p className="text-sm font-bold text-blue-200/90 uppercase tracking-[0.15em]">
          EXPLORE THE RANGE
        </p>
      </div>
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {/* Duplicate content for seamless loop */}
          {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((item, idx) => (
            <div key={idx} className="inline-flex items-center gap-8 px-8">
              <span className="text-white font-display-lg text-2xl md:text-3xl uppercase tracking-wider font-bold opacity-90 hover:opacity-100 transition-opacity cursor-default drop-shadow-sm">
                {item}
              </span>
              <span className="text-blue-300 text-2xl opacity-70">★</span>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
        }
        .marquee-track {
          display: inline-flex;
          animation: marquee-scroll 40s linear infinite;
          white-space: nowrap;
        }
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
