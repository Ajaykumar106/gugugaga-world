import React from 'react';

export default function ReviewReels() {
  const reviews = [
    {
      id: 1,
      image: "/images/lifestyle.png",
      username: "@penguin_stays",
      text: '"Literally the softest thing I\'ve ever touched."'
    },
    {
      id: 2,
      image: "/images/texture.png",
      username: "@minimalist_vibes",
      text: '"Pairs perfectly with my home decor."'
    },
    {
      id: 3,
      image: "/images/hero.png",
      username: "@dreamy_interiors",
      text: '"We are obsessed with the texture."'
    },
    {
      id: 4,
      image: "/images/lifestyle.png",
      username: "@aesthetic_collector",
      text: '"10/10 gift idea."'
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8">
        <h2 className="font-headline-md text-3xl md:text-5xl text-elegant-charcoal font-bold uppercase tracking-wider text-center md:text-left">
          GUGUGAGA IN ACTION
        </h2>
      </div>

      <div className="flex gap-4 md:gap-6 overflow-x-auto px-4 md:px-margin-desktop pb-8 hide-scrollbar snap-x">
        {reviews.map((review) => (
          <div key={review.id} className="min-w-[240px] md:min-w-[300px] aspect-[4/5] md:aspect-[9/16] bg-surface-container-low rounded-[2rem] relative overflow-hidden snap-start cursor-pointer group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              alt={`Review by ${review.username}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={review.image} 
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10">
               <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center">
                 <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
               </div>
            </div>
            {/* Tag/Username */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-digital-lavender flex items-center justify-center text-white text-[10px] font-bold">G</span>
              <span className="text-xs font-bold text-elegant-charcoal">Gugugaga</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
