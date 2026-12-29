"use client";

import React from 'react';

const CATEGORIES = [
  "SUBSCRIBE FOR 10% OFF YOUR FIRST ORDER",
  "FREE WORLDWIDE SHIPPING OVER $50",
  "NEW IN",
  "TRENDING NOW",
  "OFFICIAL GUGU GAGA PLUSHIES",
  "GUGU GAGA WORLD",
  "30-DAY EASY RETURNS",
];

export default function MarqueeBanner() {
  return (
    <div className="w-full relative overflow-hidden py-3 my-4 bg-[#A1C9F1]">
      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[200%] md:w-full h-[10px] md:h-[15px]" fill="#ffffff">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="relative z-10 w-full inline-flex flex-nowrap overflow-hidden mt-2 md:mt-3">
        <div className="flex animate-marquee items-center justify-center whitespace-nowrap">
          {/* Duplicate content for seamless loop */}
          {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((item, idx) => (
            <div key={idx} className="inline-flex items-center gap-6 px-6">
              <span className="text-elegant-charcoal font-display-lg text-lg md:text-xl uppercase tracking-widest font-extrabold opacity-90 cursor-default">
                {item}
              </span>
              <span className="text-white text-lg opacity-80">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0 rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[200%] md:w-full h-[10px] md:h-[15px]" fill="#ffffff">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </div>
  );
}
