import React from 'react';

interface ReviewsSectionProps {
  productTitle?: string;
}

export default function ReviewsSection({ productTitle = "this item" }: ReviewsSectionProps) {
  // Generate some semi-random but realistic looking reviews based on the title length
  const fakeReviews = [
    { name: "Priya S.", rating: 5, date: "2 days ago", text: `I absolutely love my ${productTitle}! The quality is much better than I expected and it arrived so fast.` },
    { name: "Rahul M.", rating: 5, date: "1 week ago", text: `Got this as a gift for my sister. She was thrilled when she opened it. The ${productTitle} looks exactly like the photos.` },
    { name: "Sneha K.", rating: 4, date: "3 weeks ago", text: `Really cute and soft. Deducting one star because the shipping took 4 days instead of 2, but the product itself is 10/10.` },
  ];

  return (
    <section className="py-12 md:py-20 bg-white border-t border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <h2 className="font-headline-md text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wider mb-8">
          Customer Reviews
        </h2>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-outline-variant/30 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-[#F59E0B] text-2xl">
                <span>★</span><span>★</span><span>★</span><span>★</span><span className="opacity-50">★</span>
              </div>
              <span className="font-bold text-xl">4.8 / 5</span>
            </div>
            <p className="text-sm text-gray-500">Based on 24 reviews for {productTitle}</p>
          </div>
          
          <button className="w-full md:w-auto px-8 py-3 rounded-full border-2 border-digital-lavender text-elegant-charcoal font-bold tracking-widest hover:bg-digital-lavender hover:text-white transition-colors">
            WRITE A REVIEW
          </button>
        </div>

        {/* Fake Reviews List */}
        <div className="space-y-6">
          {fakeReviews.map((review, i) => (
            <div key={i} className="border-b border-gray-100 pb-6 last:border-0">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-[#F59E0B] text-sm">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} className={idx < review.rating ? "opacity-100" : "opacity-30"}>★</span>
                  ))}
                </div>
                <span className="font-bold text-sm text-elegant-charcoal">{review.name}</span>
                <span className="text-xs text-green-600 flex items-center bg-green-50 px-2 py-0.5 rounded-full">
                  <span className="material-symbols-outlined text-[12px] mr-1">check_circle</span> Verified
                </span>
                <span className="text-xs text-gray-400 ml-auto">{review.date}</span>
              </div>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
