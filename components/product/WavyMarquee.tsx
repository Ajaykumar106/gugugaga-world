"use client";

import React from 'react';

const MESSAGES = [
  "💕 MADE WITH LOVE, PACKED WITH JOY!",
  "💕 YOUR DAILY DOSE OF HAPPY!",
  "💕 CHIC, CUTE & OH-SO-KAWAII",
  "💕 DESIGNED FOR YOU, INSPIRED BY SEOUL",
];

export default function WavyMarquee() {
  return (
    <div className="w-full relative overflow-hidden py-4 my-8" style={{ background: '#A3D2F7', clipPath: 'polygon(0 10%, 100% 0, 100% 90%, 0 100%)' }}>
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {/* Duplicate content for seamless loop */}
          {[...MESSAGES, ...MESSAGES, ...MESSAGES, ...MESSAGES].map((msg, idx) => (
            <span key={idx} className="inline-flex items-center gap-4 px-6 text-white font-bold text-sm md:text-base uppercase tracking-wider whitespace-nowrap">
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
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
