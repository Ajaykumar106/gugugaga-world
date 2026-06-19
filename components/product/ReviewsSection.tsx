import React from 'react';

export default function ReviewsSection() {
  return (
    <section className="py-16 md:py-24 bg-white border-t border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <h2 className="font-headline-md text-3xl md:text-5xl text-elegant-charcoal font-bold uppercase tracking-widest text-center mb-12">
          REVIEWS
        </h2>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-outline-variant/30 pb-12">
          <div className="flex gap-1 text-[#F59E0B] text-2xl">
            {/* Empty stars using unicode outlines */}
            <span>☆</span>
            <span>☆</span>
            <span>☆</span>
            <span>☆</span>
            <span>☆</span>
          </div>
          
          <button className="px-8 py-3 rounded-full border-2 border-digital-lavender text-elegant-charcoal font-bold uppercase tracking-widest hover:bg-digital-lavender hover:text-white transition-colors">
            WRITE A REVIEW
          </button>
        </div>
      </div>
    </section>
  );
}
