import React from 'react';

export default function ReviewReels() {
  const reviews = [
    {
      id: 1,
      image: "/images/lifestyle.png",
      username: "@sanctuary_stays",
      text: '"Literally the softest thing I\'ve ever touched. My anxiety level = zero."'
    },
    {
      id: 2,
      image: "/images/texture.png",
      username: "@minimalist_vibes",
      text: '"Pairs perfectly with my home decor. It\'s an adult plushie for sure."'
    },
    {
      id: 3,
      image: "/images/hero.png",
      username: "@dreamy_interiors",
      text: '"I bought one for me and my sister. We are obsessed with the texture."'
    },
    {
      id: 4,
      image: "/images/lifestyle.png",
      username: "@aesthetic_collector",
      text: '"The packaging alone is worth it. 10/10 gift idea."'
    }
  ];

  return (
    <section className="mt-section-gap space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display-lg text-headline-lg">Shared Sanctuary Moments</h2>
          <p className="text-body-md text-primary/60">See how Pipsy lives in our community.</p>
        </div>
        <button className="text-label-lg font-bold text-primary flex items-center gap-2 group">
          View All Stories <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-8 hide-scrollbar snap-x">
        {reviews.map((review) => (
          <div key={review.id} className="min-w-[280px] md:min-w-[320px] aspect-[9/16] bg-elegant-charcoal rounded-xl relative overflow-hidden snap-start shadow-xl cursor-pointer group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              alt={`Review by ${review.username}`} 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
              src={review.image} 
            />
            <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-t from-black/80 via-transparent to-transparent">
              <div className="flex justify-end">
                <span className="material-symbols-outlined text-warm-cream">play_circle</span>
              </div>
              <div className="text-warm-cream space-y-2">
                <p className="font-bold text-label-lg">{review.username}</p>
                <p className="text-label-sm line-clamp-2">{review.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
