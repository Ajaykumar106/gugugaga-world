import React from 'react';

export default function ReviewReels() {
  const reviews = [
    {
      id: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPni_lJAp8jk7iwujwfDIxGsazb_7J1n2dXM6MlTekGq_X4x1ZkfcqdkHMk9adhkIVnpWz0jr1Ushh-CHMsM_O38Nclk4hKjLYXEurPCPnlG5gFwBz_LvaYpDIkDWqpZnvxMGAhBRJL-1xA30u8Rg8zQPJwuELrFNH9m59rSPItszGAHA6KdrFbi2oSOfv8uVKBQmYKSVxUqI2u7kZBg-KIFgtUUk699wNcTbgfM84fEAIiv5iTWp2O3yd9L9uvlqkpH5CgOHlpyo",
      username: "@sanctuary_stays",
      text: '"Literally the softest thing I\'ve ever touched. My anxiety level = zero."'
    },
    {
      id: 2,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtyVFg02aDyPS8SQ3dZW2XqLfUPT_JqMQgVX5iJyeb3SeuossCDo4hygQhAsw2aEEj_97Vs6RO26IeJtaHnc-B50Nd7uXX6iiRud4_Hyl4-P4J0xOEDOk9TCyN6aPVbaSjSwaYN0KyzwbZbRhrhIN1Lrm5iqrYSbvHO3erruK-rYgIYuwImewfgykbiD3Ib8TMvcTiohRI6gVR7JyCiCQy10C-Ze1hCVyW6xfQ2buAos1m5JTJ1t2NBCzJdOyLQ1y26Kit3LHgd7E",
      username: "@minimalist_vibes",
      text: '"Pairs perfectly with my home decor. It\'s an adult plushie for sure."'
    },
    {
      id: 3,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpKs0SGnMlvnBHfjt9AVlxqPjAxZ2kkpfTXGF7benqjpwK_TCJeMLnvmq2_Hu0adEPci7PGHl1_6kX9q2xPG12UDJrKlj_atkrX5f75F9nltAS6fb760G2HeMj67pvrrVTrtL45NwWy_U2dZls7SmGhdNJD40xtlCQW0XGNKoW0ZsNbaXkGnck0BXcnDAvb2cFKx5GbeiHVHbRCnRoLdo28giQJK0IPUVSeoZ6_lAm1kbd4O9rQVTabS3vlUnlWQgDo3rInKiFGqU",
      username: "@dreamy_interiors",
      text: '"I bought one for me and my sister. We are obsessed with the texture."'
    },
    {
      id: 4,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIrcFgJiEtLaV3iVzxNggQ8hqhIs_TVDNjSzj83QyTngTHgZC9N96qUpzIl06i0h0S31KW1uttdpTKvhY0xaPV6hM2Az3npmcY1313xj2zQ_XwSOLVR7P0MJUDzDbvKu4l8K7wWpjrzn35KmQ0z25l5y4HXq2QoGfRoSlos7IVmk_FrAe0qPh0VN_TEsLwPq77etvdwzDLXywtpFQ-OWdDC2NZMbknGSZGvOT5NbeSfkq6a4GpuQqginytjOp6S4RZxlGSY9Wqn9M",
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
