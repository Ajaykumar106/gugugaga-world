"use client";

import React from 'react';

export default function CustomerReviews({ productName }: { productName?: string }) {
  return (
    <div className="py-12 md:py-16 bg-white border-t border-outline-variant/20">
      <div className="max-w-4xl mx-auto px-4 md:px-0 text-center">
        <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-elegant-charcoal mb-3">
          Customer Reviews
        </h2>
        <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto mb-6">
          No verified reviews yet for {productName || 'this item'}. Verified buyer reviews appear
          here automatically once orders are delivered.
        </p>
        <p className="text-xs text-gray-500">
          Have you already received your order? Check your email after delivery to leave a verified
          review.
        </p>
      </div>
    </div>
  );
}
