import React from 'react';

interface ReviewsSectionProps {
  productTitle?: string;
}

const mockReviews = [
  {
    id: '1',
    author: 'Chloe M.',
    rating: 5,
    date: '2 days ago',
    verified: true,
    title: 'Absolutley in love!',
    comment: "Literally the cutest plushie I've ever owned! The quality is top tier, so incredibly soft and squishy. Came packaged with so much care too.",
  },
  {
    id: '2',
    author: 'Alex P.',
    rating: 5,
    date: '1 week ago',
    verified: true,
    title: 'Perfect gift item',
    comment: "Bought this as a gift for my partner and they were obsessed! Super fast shipping and top quality item. Will definitely order more!",
  },
  {
    id: '3',
    author: 'Samantha L.',
    rating: 5,
    date: '2 weeks ago',
    verified: true,
    title: 'Super soft velvet feel',
    comment: "The material is ultra-soft cloud velvet just as advertised. Exceeded my expectations completely! 10/10 companion.",
  },
  {
    id: '4',
    author: 'Jordan T.',
    rating: 5,
    date: '3 weeks ago',
    verified: true,
    title: 'Adorable & high quality',
    comment: "Fast shipping and item matched the description perfectly. Fits right in with my room aesthetic and brings so much joy!",
  },
];

export default function ReviewsSection({ productTitle = "this item" }: ReviewsSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-white border-t border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <h2 className="font-headline-md text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wider mb-8">
          Customer Reviews
        </h2>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-outline-variant/30 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="flex text-[#F59E0B] text-2xl">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="font-bold text-2xl text-elegant-charcoal">4.9 / 5</span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Based on 48 verified customer reviews for {productTitle}</p>
          </div>
        </div>

        {/* Mock Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockReviews.map((review) => (
            <div key={review.id} className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <div className="flex text-[#F59E0B] text-lg">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
                <h4 className="font-bold text-elegant-charcoal mb-1 text-base">{review.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{review.comment}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20 text-xs">
                <span className="font-semibold text-elegant-charcoal">{review.author}</span>
                {review.verified && (
                  <span className="flex items-center gap-1 text-emerald-600 font-medium">
                    <span className="material-symbols-outlined text-[14px]">verified</span> Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
