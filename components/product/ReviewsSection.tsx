import React from 'react';

interface ReviewsSectionProps {
  productTitle?: string;
}

export default function ReviewsSection({ productTitle = "this item" }: ReviewsSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-white border-t border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <h2 className="font-headline-md text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wider mb-8">
          Customer Reviews
        </h2>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-outline-variant/30 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-[#F59E0B] text-2xl opacity-30">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="font-bold text-xl">0.0 / 5</span>
            </div>
            <p className="text-sm text-gray-500">Be the first to review {productTitle}</p>
          </div>
        </div>

        {/* Empty State */}
        <div className="py-8 text-center text-gray-500">
          <p>No reviews yet. Check back later!</p>
        </div>
      </div>
    </section>
  );
}
