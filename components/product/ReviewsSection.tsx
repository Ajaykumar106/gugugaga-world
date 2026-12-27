import React from 'react';

interface ReviewsSectionProps {
  productTitle?: string;
}

export default function ReviewsSection({ productTitle = 'this item' }: ReviewsSectionProps) {
  return (
    <section className="py-12 md:py-16 bg-white border-t border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop text-center">
        <h2 className="font-headline-md text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wider mb-3">
          Customer Reviews
        </h2>
        <p className="text-sm md:text-base text-gray-500 max-w-xl mx-auto">
          Be the first to review {productTitle}. Only verified customers can leave a review after
          delivery.
        </p>
      </div>
    </section>
  );
}
