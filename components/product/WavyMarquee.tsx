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
    <div className="w-full relative overflow-hidden py-6 my-8 bg-[#A1C9F1]">
      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[200%] md:w-full h-[20px] md:h-[30px]" fill="#ffffff">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="marquee-wrapper mt-2">
        <div className="marquee-track">
          {/* Duplicate content for seamless loop */}
          {[...MESSAGES, ...MESSAGES, ...MESSAGES, ...MESSAGES].map((msg, idx) => (
            <span key={idx} className="inline-flex items-center gap-4 px-6 text-white font-bold text-sm md:text-base uppercase tracking-wider whitespace-nowrap drop-shadow-sm">
              {msg}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0 rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[200%] md:w-full h-[20px] md:h-[30px]" fill="#ffffff">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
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
