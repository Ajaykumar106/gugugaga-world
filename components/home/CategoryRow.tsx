"use client";

import React from 'react';
import Link from 'next/link';

const CATEGORIES = [
  {
    id: 1,
    title: 'NEW ARRIVALS',
    image: '/images/cute_penguin_hero.png',
    href: '/collections/new',
    bgColor: 'bg-[#F2C99D]'
  },
  {
    id: 2,
    title: 'PLUSHIES',
    image: '/images/penguin_premium_plush_hero.png',
    href: '/collections/plushies',
    bgColor: 'bg-[#FCAEAE]'
  },
  {
    id: 3,
    title: 'K-LIVING',
    image: '/images/penguin_lifestyle_hero.png',
    href: '/collections/living',
    bgColor: 'bg-[#B1D4E0]'
  },
  {
    id: 4,
    title: 'ESSENTIALS',
    image: '/images/uni_hero_4.png',
    href: '/collections/essentials',
    bgColor: 'bg-[#F9D46A]'
  },
  {
    id: 5,
    title: 'LIFESTYLE',
    image: '/images/uni_hero_2.png',
    href: '/collections/lifestyle',
    bgColor: 'bg-[#A3E4D7]'
  },
  {
    id: 6,
    title: 'STATIONERY',
    image: '/images/uni_hero_1.png',
    href: '/collections/stationery',
    bgColor: 'bg-[#F5B7B1]'
  }
];

export default function CategoryRow() {
  return (
    <section className="py-10 bg-[#FFFDF8] overflow-hidden border-b border-elegant-charcoal/5">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 text-center">
        <h2 
          className="font-black text-3xl md:text-4xl text-white uppercase tracking-widest inline-block"
          style={{ 
            WebkitTextStroke: '1.5px #005C53', 
            textShadow: '2px 2px 0px rgba(0,0,0,0.05)',
            fontFamily: 'var(--font-fredoka), "Fredoka One", cursive'
          }}
        >
          NEW PRODUCTS
        </h2>
      </div>

      <div className="flex gap-4 md:gap-8 overflow-x-auto pl-6 pr-4 md:px-margin-desktop md:justify-center pb-6 hide-scrollbar">
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="flex flex-col items-center gap-3 group shrink-0"
          >
            <div className={`w-[80px] h-[80px] md:w-[100px] md:h-[100px] rounded-[1.2rem] md:rounded-2xl ${category.bgColor} p-1 overflow-hidden transition-transform duration-300 group-hover:-translate-y-2 shadow-sm group-hover:shadow-md`}>
              <div className="w-full h-full rounded-[1rem] overflow-hidden bg-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <span className="font-bold text-[10px] md:text-xs text-[#005C53] uppercase tracking-widest text-center leading-tight max-w-[80px] md:max-w-[100px]">
              {category.title.replace(' ', '\n')}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
