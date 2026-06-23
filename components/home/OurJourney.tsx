import React from 'react';

export default function OurJourney() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        
        {/* Top Highlight Cards - match screenshot 2 */}
        <div className="bg-[#FFF8E9] rounded-3xl p-8 mb-16 shadow-sm border border-[#FDF2D9]">
          <div className="grid grid-cols-2 gap-6 items-start text-center">
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-4xl text-[#F4C430]">cloud</span>
              <h3 className="font-display-lg text-lg md:text-2xl text-elegant-charcoal font-bold uppercase tracking-wide leading-tight" style={{ textShadow: '2px 2px 0px rgba(0, 168, 150, 0.2)' }}>
                DESIGNED FOR EVERYDAY JOY
              </h3>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-4xl text-[#F4C430]">redeem</span>
              <h3 className="font-display-lg text-lg md:text-2xl text-elegant-charcoal font-bold uppercase tracking-wide leading-tight" style={{ textShadow: '2px 2px 0px rgba(0, 168, 150, 0.2)' }}>
                THOUGHTFUL GIFTING MADE EASY
              </h3>
            </div>
          </div>
        </div>

        {/* Decorative Blob & Title */}
        <div className="relative mb-8 pl-4 md:pl-8">
          <div className="w-16 h-16 md:w-20 md:h-20 mb-4 animate-bounce-slow">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#C88A3B]">
              {/* Cute star/blob SVG */}
              <path d="M49.5 0C52.7 18.2 65.4 28.5 83 29C66.7 36.8 59.8 49.6 62.5 67.5C51.6 55.4 37.9 54.4 22 61C30.4 46.2 26 31.9 9 24.5C26.5 21.6 37 10.9 49.5 0Z" fill="currentColor" />
              {/* Eyes */}
              <circle cx="40" cy="35" r="3" fill="#4B3D3D" />
              <circle cx="58" cy="35" r="3" fill="#4B3D3D" />
              {/* Blush */}
              <circle cx="34" cy="40" r="3" fill="#FFB6C1" opacity="0.8" />
              <circle cx="64" cy="40" r="3" fill="#FFB6C1" opacity="0.8" />
              {/* Smile */}
              <path d="M46 42 Q49 46 52 42" stroke="#4B3D3D" strokeWidth="2" strokeLinecap="round" fill="none" />
              {/* Bow */}
              <path d="M30 18 C28 14 22 16 26 20 C22 24 28 26 30 22 C32 26 38 24 34 20 C38 16 32 14 30 18 Z" fill="#FFB6C1" />
            </svg>
          </div>
          
          <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-elegant-charcoal font-black uppercase tracking-wider mb-6" style={{ textShadow: '2px 2px 0px rgba(0, 168, 150, 0.2)' }}>
            OUR DESIGN<br />PHILOSOPHY
          </h2>
          
          <p className="font-body-md text-base md:text-lg text-elegant-charcoal/80 leading-relaxed max-w-2xl">
            At Gugu Gaga World, design is where joy meets purpose. We blend cute, playful aesthetics with thoughtful functionality, creating essentials that make everyday life brighter and easier.
          </p>
        </div>
      </div>
    </section>
  );
}
