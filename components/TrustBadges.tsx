'use client';

const BADGES = [
  {
    title: 'Secure Checkout',
    desc: 'SSL Encrypted Payment',
    icon: 'lock',
    color: 'bg-blue-50 text-blue-500'
  },
  {
    title: 'Worldwide Shipping',
    desc: 'Tracked Delivery (7–15 Business Days)',
    icon: 'public',
    color: 'bg-[#F3EFFB] text-digital-lavender'
  },
  {
    title: '30-Day Returns',
    desc: 'Hassle-Free Returns',
    icon: 'assignment_return',
    color: 'bg-green-50 text-green-500'
  },
  {
    title: '24/7 Support',
    desc: 'We are here to help',
    icon: 'support_agent',
    color: 'bg-orange-50 text-orange-500'
  },
];

export default function TrustBadges() {
  return (
    <section className="py-16 md:py-24 bg-white border-y border-outline-variant/30">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BADGES.map((badge) => (
            <div 
              key={badge.title} 
              className="flex flex-col items-center justify-center p-8 bg-surface-container-lowest rounded-[2rem] border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center group"
            >
              <div className={`w-16 h-16 rounded-full ${badge.color} flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[32px]">{badge.icon}</span>
              </div>
              <h3 className="font-display-lg text-lg font-bold text-elegant-charcoal mb-2">{badge.title}</h3>
              <p className="text-sm font-medium text-on-surface-variant">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
