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
    <section className="py-12 bg-white overflow-hidden border-b border-gray-100">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 text-center">
        <h2 className="font-extrabold text-2xl md:text-3xl text-gray-900 uppercase tracking-widest">
          EXPLORE CATEGORIES
        </h2>
        <div className="w-12 h-1 bg-[#00A896] mx-auto mt-2 rounded-full" />
      </div>

      <div className="flex gap-4 md:gap-8 overflow-x-auto pl-6 pr-4 md:px-margin-desktop md:justify-center pb-6 hide-scrollbar">
        {CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="flex flex-col items-center gap-3 group shrink-0"
          >
            <div className="w-[84px] h-[84px] md:w-[104px] md:h-[104px] rounded-2xl bg-white border-2 border-gray-100 group-hover:border-[#00A896] p-1.5 overflow-hidden transition-all duration-300 group-hover:-translate-y-1 shadow-sm group-hover:shadow-md">
              <div className="w-full h-full rounded-xl overflow-hidden bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={category.image} 
                  alt={category.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
            <span className="font-bold text-[11px] md:text-xs text-gray-800 group-hover:text-[#00A896] uppercase tracking-wider text-center leading-tight max-w-[84px] md:max-w-[104px] transition-colors">
              {category.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
