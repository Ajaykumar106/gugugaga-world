import React from 'react';

export default function OurJourney() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        
        {/* Top Highlight Cards - match screenshot 2 */}
        <div className="bg-[#FFF8E9] rounded-3xl p-8 mb-16 shadow-sm border border-[#FDF2D9]">
          <div className="grid grid-cols-2 gap-6 items-start text-center">
            <div className="flex flex-col items-center gap-4">
              <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-4xl text-[#F4C430]">cloud</span>
              <h3 className="font-display-lg text-lg md:text-2xl text-elegant-charcoal font-bold uppercase tracking-wide leading-tight" style={{ textShadow: '2px 2px 0px rgba(0, 168, 150, 0.2)' }}>
                DESIGNED FOR EVERYDAY JOY
              </h3>
            </div>
            <div className="flex flex-col items-center gap-4">
              <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-4xl text-[#F4C430]">redeem</span>
              <h3 className="font-display-lg text-lg md:text-2xl text-elegant-charcoal font-bold uppercase tracking-wide leading-tight" style={{ textShadow: '2px 2px 0px rgba(0, 168, 150, 0.2)' }}>
                THOUGHTFUL GIFTING MADE EASY
              </h3>
            </div>
          </div>
        </div>

        {/* Storytelling Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 pl-4 md:pl-8">
          <div className="w-full md:w-1/2 relative aspect-square md:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-sm group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/images/uni_hero_3.png" 
              alt="Gugu Gaga World Story" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-elegant-charcoal font-black uppercase tracking-wider mb-6 leading-tight">
              OUR DESIGN<br />PHILOSOPHY
            </h2>
            
            <p className="font-body-md text-base md:text-lg text-elegant-charcoal/80 leading-relaxed mb-6">
              Welcome to Gugu Gaga World. Our story began with a simple idea: the world needs more cuddles. We set out to design not just plushies, but companions that bring warmth, aesthetic charm, and everyday joy into your life.
            </p>
            <p className="font-body-md text-base md:text-lg text-elegant-charcoal/80 leading-relaxed">
              Every curve, every pastel hue, and every incredibly soft fabric is carefully chosen. We blend cute, playful aesthetics with thoughtful functionality, creating premium essentials that make your space brighter and your heart happier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
