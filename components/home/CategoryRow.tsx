"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { ShopifyProduct } from '@/lib/shopify-types';

interface CategorySpec {
  id: string;
  title: string;
  href: string;
  fallbackImage: string;
  matches: (p: ShopifyProduct) => boolean;
}

const CATEGORY_SPECS: CategorySpec[] = [
  {
    id: 'new',
    title: 'NEW ARRIVALS',
    href: '/collections?sort=newest',
    fallbackImage: '/images/gugugaga-butterfly-logo.png',
    matches: () => true,
  },
  {
    id: 'plushies',
    title: 'PLUSHIES',
    href: '/collections?category=Plushies',
    fallbackImage: '/images/penguin_premium_plush_hero.png',
    matches: (p) => {
      const t = p.title.toLowerCase();
      const pt = (p.productType || '').toLowerCase();
      const tags = (p.tags || []).map((x) => x.toLowerCase());
      return (
        pt === 'plushies' ||
        tags.includes('plushie') ||
        t.includes('plush') ||
        t.includes('doll')
      );
    },
  },
  {
    id: 'keychains',
    title: 'KEYCHAINS',
    href: '/collections?category=Keychains',
    fallbackImage: '/images/penguin_keychain_hero.png',
    matches: (p) => {
      const t = p.title.toLowerCase();
      const pt = (p.productType || '').toLowerCase();
      const tags = (p.tags || []).map((x) => x.toLowerCase());
      return (
        pt === 'keychains' ||
        tags.includes('keychain') ||
        t.includes('keychain') ||
        t.includes('charm')
      );
    },
  },
  {
    id: 'accessories',
    title: 'ACCESSORIES',
    href: '/collections?category=Accessories',
    fallbackImage: '/images/uni_hero_4.png',
    matches: (p) => {
      const t = p.title.toLowerCase();
      const pt = (p.productType || '').toLowerCase();
      const tags = (p.tags || []).map((x) => x.toLowerCase());
      return (
        pt === 'accessories' ||
        tags.includes('accessories') ||
        tags.includes('figure') ||
        tags.includes('desk-mat') ||
        t.includes('desk') ||
        t.includes('figure')
      );
    },
  },
  {
    id: 'lifestyle',
    title: 'LIFESTYLE',
    href: '/collections?category=Lifestyle',
    fallbackImage: '/images/uni_hero_2.png',
    matches: (p) => {
      const t = p.title.toLowerCase();
      const pt = (p.productType || '').toLowerCase();
      const tags = (p.tags || []).map((x) => x.toLowerCase());
      return (
        pt === 'lifestyle' ||
        tags.includes('lifestyle') ||
        t.includes('blanket') ||
        t.includes('towel')
      );
    },
  },
  {
    id: 'stationery',
    title: 'STATIONERY',
    href: '/collections?category=Stationery',
    fallbackImage: '/images/uni_hero_1.png',
    matches: (p) => {
      const t = p.title.toLowerCase();
      const pt = (p.productType || '').toLowerCase();
      const tags = (p.tags || []).map((x) => x.toLowerCase());
      return (
        pt === 'stationery' ||
        tags.includes('stationery') ||
        tags.includes('stickers') ||
        t.includes('sticker') ||
        t.includes('card skin')
      );
    },
  },
];

export default function CategoryRow({ products = [] }: { products?: ShopifyProduct[] }) {
  // Dynamically pick a distinct live product image for each category from current store inventory.
  // Because `products` is fetched sorted by CREATED_AT DESC and ISR-revalidated every 60s,
  // adding or removing products in Shopify automatically updates these category circle images!
  const usedIds = new Set<string>();

  const resolvedCategories = CATEGORY_SPECS.map((spec) => {
    const candidates = products.filter(
      (p) => (p.featuredImage?.url || p.images?.[0]?.url) && spec.matches(p)
    );
    const chosen = candidates.find((p) => !usedIds.has(p.id)) || candidates[0] || null;
    if (chosen) usedIds.add(chosen.id);

    const liveImg = chosen?.featuredImage?.url || chosen?.images?.[0]?.url || spec.fallbackImage;
    return {
      ...spec,
      image: liveImg,
      productTitle: chosen?.title || spec.title,
    };
  });

  return (
    <section className="py-12 bg-white overflow-hidden border-b border-gray-100">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 text-center">
        <h2 className="font-bubble font-bold text-2xl md:text-3xl text-gray-900 uppercase tracking-wider">
          EXPLORE CATEGORIES
        </h2>
        <div className="w-12 h-1 bg-[#00A896] mx-auto mt-2 rounded-full" />
      </div>

      <div className="flex gap-5 md:gap-9 overflow-x-auto pl-6 pr-4 md:px-margin-desktop md:justify-center pb-6 hide-scrollbar">
        {resolvedCategories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="flex flex-col items-center gap-3 group shrink-0"
          >
            <div className="w-[88px] h-[88px] md:w-[112px] md:h-[112px] rounded-full bg-white border-2 border-gray-100 group-hover:border-[#00A896] p-1.5 overflow-hidden transition-[transform,border-color,box-shadow] duration-300 group-hover:-translate-y-1 shadow-sm group-hover:shadow-md">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F8F7F9]">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 88px, 112px"
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
            <span className="font-bubble font-semibold text-[11px] md:text-xs text-gray-800 group-hover:text-[#00A896] uppercase tracking-wider text-center leading-tight max-w-[92px] md:max-w-[116px] transition-colors">
              {category.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
