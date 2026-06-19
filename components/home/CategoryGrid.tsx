"use client";

import React from 'react';

const CATEGORIES = [
  { id: 1, name: "PLUSHIES", image: "/images/hero.png", href: "/collections/plushies" },
  { id: 2, name: "STATIONERY", image: "/images/lifestyle.png", href: "/collections/stationery" },
  { id: 3, name: "LAMPS", image: "/images/texture.png", href: "/collections/lamps" },
  { id: 4, name: "BAGS", image: "/images/hero.png", href: "/collections/bags" },
  { id: 5, name: "KEYCHAINS", image: "/images/lifestyle.png", href: "/collections/keychains" },
  { id: 6, name: "APPAREL", image: "/images/texture.png", href: "/collections/apparel" }
];

export default function CategoryGrid() {
  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <h2 className="sr-only">Shop by Category</h2>
        
        <div className="flex gap-4 md:gap-8 overflow-x-auto hide-scrollbar pb-4 snap-x">
          {CATEGORIES.map((category) => (
            <a 
              key={category.id} 
              href={category.href}
              className="flex flex-col items-center gap-3 min-w-[100px] md:min-w-[140px] snap-start group"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-surface-container-low border-2 border-transparent group-hover:border-digital-lavender transition-all duration-300 shadow-sm group-hover:shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-xs md:text-sm font-bold text-elegant-charcoal tracking-widest uppercase group-hover:text-digital-lavender transition-colors">
                {category.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
