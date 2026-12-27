"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCurrency } from '../CurrencyContext';
import type { ShopifyProduct } from '@/lib/shopify-types';

interface RelatedProductsProps {
  products: ShopifyProduct[];
  title?: string;
  subtitle?: string;
}

export default function RelatedProducts({
  products,
  title = 'YOU MAY ALSO LIKE',
  subtitle = 'Customers who viewed this item also bought',
}: RelatedProductsProps) {
  const { formatPrice } = useCurrency();

  if (!products || products.length === 0) return null;

  return (
    <section
      id="related-products"
      className="py-12 border-t border-elegant-charcoal/10 mt-16 max-w-[1600px] mx-auto px-4 md:px-8"
    >
      <div className="flex flex-col mb-6 md:mb-8 text-left md:text-center">
        <h2 className="font-display-lg text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wide">
          {title}
        </h2>
        <p className="text-elegant-charcoal/60 mt-1 text-xs md:text-sm">{subtitle}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3 md:gap-5">
        {products.map((product) => {
          const imgUrl =
            product.featuredImage?.url ||
            product.images?.[0]?.url ||
            '/images/gugugaga-logo.png';
          const priceNum = parseFloat(product.price?.amount || '0');
          const compareAtNum = parseFloat(product.compareAtPrice?.amount || '0');

          return (
            <Link
              key={product.id}
              href={`/products/${product.handle}`}
              className="group bg-white border border-transparent hover:border-gray-100 overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 flex flex-col h-full"
            >
              <div className="aspect-square relative bg-[#F8F7F9] overflow-hidden">
                <Image
                  src={imgUrl}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 16vw"
                  loading="lazy"
                />
              </div>
              <div className="p-2 md:p-3 flex flex-col flex-1">
                <h3
                  className="font-bold text-[11px] md:text-sm text-elegant-charcoal leading-tight line-clamp-2 mb-1 group-hover:text-[#00A896] transition-colors"
                  title={product.title}
                >
                  {product.title.length > 40 ? product.title.substring(0, 40) + '...' : product.title}
                </h3>
                <div className="flex items-center gap-1.5 mt-auto pt-1">
                  <span className="text-[14px] md:text-lg font-bold text-elegant-charcoal leading-none">
                    {formatPrice(priceNum, product.price?.currencyCode)}
                  </span>
                  {compareAtNum > priceNum && (
                    <span className="text-[11px] md:text-xs text-gray-500 line-through">
                      {formatPrice(compareAtNum, product.compareAtPrice?.currencyCode || product.price?.currencyCode)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
