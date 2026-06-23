"use client";

import React from 'react';
import Link from 'next/link';

const CATEGORIES = [
  { id: 1, name: "Plushies", image: "/images/penguin_premium_plush_hero.png" },
  { id: 2, name: "Stationery", image: "/images/hero_banner_1_new.png" },
  { id: 3, name: "Lamps", image: "/images/hero_banner_2_new.png" },
  { id: 4, name: "Bags", image: "/images/hero_banner_3_new.png" },
  { id: 5, name: "Keychains", image: "/images/penguin_lifestyle_hero.png" },
  { id: 6, name: "Gifts", image: "/images/penguin_premium_plush_hero.png" },
];

export default function CategoryGrid() {
  return (
    <section className="py-8 md:py-14 bg-white">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <h2 className="sr-only">Shop by Category</h2>

        <div className="flex gap-5 md:gap-8 lg:gap-10 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory md:justify-center">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/collections?category=${encodeURIComponent(category.name)}`}
              className="flex flex-col items-center gap-3 min-w-[90px] md:min-w-[120px] snap-start group flex-shrink-0"
            >
              {/* Circular Image Bubble */}
              <div className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border border-gray-100 group-hover:border-digital-lavender transition-all duration-300 shadow-sm group-hover:shadow-md bg-gray-50 group-hover:-translate-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              {/* Category Name */}
              <span className="text-[11px] md:text-xs font-bold text-elegant-charcoal tracking-[0.15em] uppercase group-hover:text-digital-lavender transition-colors duration-200">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
