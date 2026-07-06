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
        
        {/* Honest Review Section */}
        <div className="bg-[#FFFDF8] rounded-3xl p-8 md:p-12 text-center border border-outline-variant/20">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-[#00A896]/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#00A896] text-3xl">rate_review</span>
            </div>
          </div>
          
          <h3 className="font-display-lg text-xl md:text-2xl text-elegant-charcoal font-bold mb-3">
            Be the First to Review!
          </h3>
          <p className="text-elegant-charcoal/60 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
            Have you purchased <strong>{productTitle}</strong>? Share your experience and help other customers make their decision.
          </p>
          
          <a 
            href={`mailto:support@gugugagaworld.com?subject=Product Review: ${encodeURIComponent(productTitle)}&body=Hi! I'd like to share my review for ${encodeURIComponent(productTitle)}.%0A%0AMy Rating (1-5 stars): %0A%0AMy Review: %0A%0A`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-elegant-charcoal text-white font-bold tracking-widest text-sm hover:bg-black transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-lg">edit</span>
            WRITE A REVIEW
          </a>
          
          <p className="mt-6 text-xs text-elegant-charcoal/40">
            All reviews are verified after purchase confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
