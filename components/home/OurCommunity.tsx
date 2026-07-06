"use client";

import React from 'react';
import Image from 'next/image';

const COMMUNITY_REVIEWS = [
  { text: "STYLISH, AFFORDABLE, AND SUPER PRACTICAL. LOVE MY NEW PLUSHIE!", name: "ANANYA S." },
  { text: "QUIRKY STATIONERY AND CHIC HOMEWARE – SHOPPING HERE FEELS JOYFUL.", name: "RIYA M." },
  { text: "PERFECT PLACE FOR GIFTS – THE PLUSH TOYS WERE A HUGE HIT!", name: "PRIYA K." },
  { text: "GUGU GAGA MAKES EVERYDAY ITEMS FEEL SPECIAL. CUTE DESIGNS WITH GREAT QUALITY!", name: "SNEHA R." },
  { text: "THE STORE VIBE IS SO CHEERFUL, IT'S AN EXPERIENCE, NOT JUST SHOPPING.", name: "KAVYA T." },
];

const COMMUNITY_IMAGES = [
  "/images/k_lifestyle_room_2_1782205889018.png",
  "/images/k_lifestyle_towel_4_1782233114621.png",
  "/images/k_lifestyle_cuddle_3_1782205902746.png",
  "/images/k_lifestyle_plushie_1_1782205876053.png",
];

export default function OurCommunity() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        
        <div className="flex justify-between items-end mb-10">
          <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider">
            OUR COMMUNITY
          </h2>
          <a href="https://youtube.com/@GuguGagaCN" target="_blank" rel="noopener noreferrer" className="hidden md:inline-block border-2 border-[#00A896] text-[#00A896] px-6 py-2 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#00A896] hover:text-white transition-colors">
            JOIN OUR YOUTUBE
          </a>
        </div>

        {/* Reviews Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto pb-8 hide-scrollbar snap-x snap-mandatory">
          {COMMUNITY_REVIEWS.map((review, i) => (
            <div key={i} className="flex-none w-[280px] bg-[#FFFDF8] border border-outline-variant/20 p-6 rounded-3xl snap-start flex flex-col justify-between">
              <div>
                <div className="flex text-[#F4C430] mb-4 text-xl">
                  ★★★★★
                </div>
                <p className="text-elegant-charcoal text-sm font-bold uppercase tracking-wide leading-relaxed mb-6">
                  {review.text}
                </p>
              </div>
              <p className="text-elegant-charcoal/60 text-xs font-bold tracking-widest">
                {review.name}
              </p>
            </div>
          ))}
        </div>

        <a href="https://youtube.com/@GuguGagaCN" target="_blank" rel="noopener noreferrer" className="md:hidden block text-center border-2 border-[#00A896] text-[#00A896] px-6 py-3 rounded-full font-bold uppercase tracking-widest text-sm mb-8 hover:bg-[#00A896] hover:text-white transition-colors">
          JOIN OUR YOUTUBE
        </a>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {COMMUNITY_IMAGES.map((src, i) => (
            <div key={i} className={`relative rounded-3xl overflow-hidden bg-gray-100 ${i === 0 || i === 3 ? 'aspect-[3/4]' : 'aspect-square'}`}>
              <Image 
                src={src} 
                alt="Community image" 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-500" 
              />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
