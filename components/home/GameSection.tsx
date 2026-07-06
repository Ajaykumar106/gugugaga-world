"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function GameSection() {
  return (
    <section className="py-12 md:py-20 bg-[#E8F4F8] mt-8">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-outline-variant/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="w-full md:w-1/2">
            <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-4">
              PLAY & WIN!
            </h2>
            <p className="font-body-md text-elegant-charcoal/70 mb-8 text-lg">
              Take a break, play our exclusive mini-games, and win special discount codes for your next purchase!
            </p>
            <Link 
              href="/collections/all" 
              className="inline-block bg-digital-lavender text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#8B98E2] transition-colors shadow-md"
            >
              PLAY NOW
            </Link>
          </div>
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 bg-[#FFFDF8] rounded-full flex items-center justify-center border-8 border-digital-lavender/20 shadow-inner">
              <span className="material-symbols-outlined text-8xl text-digital-lavender opacity-80 animate-bounce">
                sports_esports
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
