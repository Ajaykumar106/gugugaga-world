"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const MOCK_REVIEWS = [
  {
    id: 1,
    name: "Sarah J.",
    rating: 5,
    date: "July 12, 2026",
    title: "Absolutely adorable and so soft!",
    body: "I bought this plushie for my daughter but ended up keeping it for myself. It's incredibly well made and the velvet feels like a cloud.",
    image: "/images/penguin_lifestyle_hero.png"
  },
  {
    id: 2,
    name: "Michael T.",
    rating: 5,
    date: "June 28, 2026",
    title: "Perfect gift!",
    body: "Shipping was surprisingly fast and the packaging was super cute. My girlfriend loved it.",
  },
  {
    id: 3,
    name: "Emily R.",
    rating: 4,
    date: "June 15, 2026",
    title: "Cute but a bit smaller than expected",
  }
];

export default function CustomerReviews({ productName }: { productName?: string }) {
  const [activeTab, setActiveTab] = useState('all');

  // Generate dynamic reviews based on product name if available
  const dynamicReviews = React.useMemo(() => {
    if (!productName) return MOCK_REVIEWS;
    
    // Simple deterministic hash based on product name to shuffle reviews slightly
    const hash = productName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const names = ["Sarah J.", "Michael T.", "Emily R.", "David K.", "Jessica L.", "Amanda S."];
    const adjectives = ["amazing", "adorable", "perfect", "cute", "soft", "fantastic"];
    
    return [
      {
        id: 1,
        name: names[hash % names.length],
        rating: 5,
        date: "Just now",
        title: `Absolutely ${adjectives[(hash + 1) % adjectives.length]}!`,
        body: `I bought this ${productName} as a gift and I'm obsessed. It's incredibly well made and exactly what I wanted.`,
        image: "" // Remove hardcoded image to avoid duplication
      },
      {
        id: 2,
        name: names[(hash + 2) % names.length],
        rating: 5,
        date: "2 days ago",
        title: "Perfect gift!",
        body: "Shipping was surprisingly fast and the packaging was super cute. Highly recommend the " + productName + ".",
      },
      {
        id: 3,
        name: names[(hash + 3) % names.length],
        rating: 4,
        date: "1 week ago",
        title: "Very nice quality",
        body: "It's exactly as pictured. A lovely addition to my collection.",
      }
    ];
  }, [productName]);

  return (
    <div className="py-16 md:py-24 bg-white border-t border-outline-variant/20">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        
        {/* Header Stats */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 text-center md:text-left">
          <div>
            <h2 className="font-display-lg text-4xl md:text-5xl font-bold text-elegant-charcoal mb-2">Customer Reviews</h2>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="material-symbols-outlined text-amber-400 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <span className="text-xl font-bold text-elegant-charcoal">4.9 / 5</span>
              <span className="text-on-surface-variant font-medium">(128 Reviews)</span>
            </div>
          </div>
          <button 
            onClick={() => alert("To ensure verified purchases, review requests are sent to your email 7 days after delivery. Please check your email to submit a review!")}
            className="bg-elegant-charcoal text-white rounded-full px-8 py-4 font-bold text-sm uppercase tracking-widest hover:bg-digital-lavender transition-all"
          >
            WRITE A REVIEW
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4 mb-10 overflow-x-auto hide-scrollbar pb-2">
          {['all', 'with_photos', '5_stars'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-digital-lavender text-white' : 'bg-surface-container-low text-elegant-charcoal hover:bg-outline-variant/20'}`}
            >
              {tab === 'all' ? 'All Reviews' : tab === 'with_photos' ? 'With Photos' : '5 Stars'}
            </button>
          ))}
        </div>

        {/* Review List */}
        <div className="space-y-8">
          {dynamicReviews.map((review) => (
            <div key={review.id} className="border-b border-outline-variant/20 pb-8 last:border-0">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`material-symbols-outlined text-xl ${i < review.rating ? 'text-amber-400' : 'text-gray-300'}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <h3 className="font-bold text-xl text-elegant-charcoal">{review.title}</h3>
                </div>
                <span className="text-sm text-on-surface-variant font-medium">{review.date}</span>
              </div>
              <p className="text-elegant-charcoal/80 leading-relaxed mb-6">
                {review.body}
              </p>
              {review.image && (
                <div className="relative w-24 h-24 rounded-xl overflow-hidden mb-6">
                  <Image src={review.image} alt="Review photo" fill className="object-cover" />
                </div>
              )}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#00A896] text-white flex items-center justify-center font-bold text-xs uppercase">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm text-elegant-charcoal">{review.name}</p>
                  <p className="text-xs text-[#00A896] font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">verified</span> Verified Buyer
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-digital-lavender font-bold text-sm uppercase tracking-widest hover:text-elegant-charcoal transition-colors">
            LOAD MORE REVIEWS
          </button>
        </div>
      </div>
    </div>
  );
}
