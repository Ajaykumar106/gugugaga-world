import React from 'react';

const REVIEWS = [
  {
    id: 1,
    name: "Sarah M.",
    location: "Los Angeles, CA",
    text: "The absolute softest plushie I have ever owned. It sits on my desk and brings me so much joy during long work hours.",
    rating: 5,
    product: "The OG Penguin",
  },
  {
    id: 2,
    name: "James T.",
    location: "London, UK",
    text: "Incredible quality. The shipping to the UK was fast and the packaging was super premium. Highly recommend!",
    rating: 5,
    product: "Digital Lavender Hoodie",
  },
  {
    id: 3,
    name: "Emily C.",
    location: "Sydney, AU",
    text: "I bought this as a gift for my sister, and I ended up ordering one for myself the next day. The velvet touch is real.",
    rating: 5,
    product: "Sleepy Pipsy Keychain",
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-white/50 border-y border-elegant-charcoal/5">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12">
          <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-4">Loved by 10,000+ Curators</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">Don&apos;t just take our word for it. Join our global sanctuary.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-elegant-charcoal/5 hover:shadow-md transition-shadow">
              <div className="flex text-primary mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-elegant-charcoal/90 mb-6 font-medium italic">&quot;{review.text}&quot;</p>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <p className="font-bold text-elegant-charcoal text-sm">{review.name}</p>
                  <p className="text-xs text-on-surface-variant">{review.location}</p>
                </div>
                <div className="text-xs bg-surface-container-low px-3 py-1 rounded-full text-elegant-charcoal">
                  {review.product}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* UGC Placeholder Grid */}
        <div className="mt-20">
          <h3 className="text-center font-display-lg text-2xl text-elegant-charcoal mb-8">Follow our journey @gugugagaworld</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-surface-container-low rounded-xl overflow-hidden group relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={`/images/lifestyle.png`} 
                  alt="UGC Content" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
