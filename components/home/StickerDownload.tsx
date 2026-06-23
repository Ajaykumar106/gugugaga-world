"use client";

import React from 'react';
import Image from 'next/image';

const STICKERS = [
  '/images/cute_penguin_hero.png',
  '/images/penguin_lifestyle_hero.png',
  '/images/penguin_premium_plush_hero.png',
  '/images/sleeping_penguin_mascot.png'
];

export default function StickerDownload() {
  return (
    <section className="py-12 md:py-20 bg-[#FFF8E9] border-y border-elegant-charcoal/5 overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="bg-[#FFDAC1] rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-sm flex flex-col md:flex-row items-center justify-between">
          
          {/* Background Decor */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#FCAEAE]/20 rounded-full blur-3xl pointer-events-none"></div>

          {/* Left Text */}
          <div className="w-full md:w-1/2 relative z-10 text-center md:text-left mb-8 md:mb-0">
            <p className="text-sm md:text-base font-bold text-elegant-charcoal/60 uppercase tracking-[0.2em] mb-3">
              FREE DIGITAL GOODIES
            </p>
            <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-4 leading-tight">
              DOWNLOAD GUGU STICKERS
            </h2>
            <p className="font-body-md text-elegant-charcoal/80 mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
              Bring some kawaii magic to your chats! Download our exclusive Gugu Gaga emoji packs and digital stickers directly from our Pinterest board.
            </p>
            <a 
              href="https://www.pinterest.com/search/pins/?q=gugu%20gaga" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E60023] hover:bg-[#c8001e] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-transform active:scale-95 shadow-md"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.41 2.967 7.41 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.592 0 12.017 0z"/>
              </svg>
              GET ON PINTEREST
            </a>
          </div>

          {/* Right Floating Stickers */}
          <div className="w-full md:w-1/2 h-[300px] relative z-10 hidden md:block">
            {STICKERS.map((src, i) => {
              const rotation = [-15, 10, -5, 20][i];
              const positions = [
                { top: '10%', left: '10%' },
                { top: '20%', right: '10%' },
                { bottom: '10%', left: '20%' },
                { bottom: '20%', right: '20%' }
              ];
              const pos = positions[i];
              const delay = i * 200;

              return (
                <div 
                  key={src}
                  className="absolute w-32 h-32 bg-white rounded-3xl p-2 shadow-lg hover:z-20 transition-all cursor-pointer animate-float"
                  style={{ 
                    ...pos, 
                    transform: `rotate(${rotation}deg)`,
                    animationDelay: `${delay}ms`
                  }}
                >
                  <div className="w-full h-full relative rounded-2xl overflow-hidden bg-gray-50">
                    <Image src={src} alt="Sticker" fill className="object-cover" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
