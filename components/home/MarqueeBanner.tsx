"use client";

import React from 'react';

const MESSAGES = [
  "💕 CUTE, CUDDLY & OH-SO-ADORABLE!",
  "💕 CRAFTED WITH LOVE, SHIPPED WITH JOY!",
  "💕 YOUR DAILY DOSE OF HAPPINESS!",
  "💕 MADE WITH LOVE, PACKED WITH JOY!",
  "💕 PREMIUM QUALITY PENGUIN PLUSHIES!",
];

export default function MarqueeBanner() {
  return (
    <div className="w-full bg-digital-lavender py-3 overflow-hidden">
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {/* Duplicate content for seamless loop */}
          {[...MESSAGES, ...MESSAGES, ...MESSAGES].map((msg, idx) => (
            <span key={idx} className="inline-flex items-center gap-4 px-6 text-white font-headline-md text-sm md:text-base uppercase tracking-wider whitespace-nowrap">
              {msg}
            </span>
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
          animation: marquee-scroll 30s linear infinite;
          white-space: nowrap;
        }
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
