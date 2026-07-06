'use client';

import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export default function TrackOrderPage() {
  const handleTrackOrder = () => {
    window.open('https://gugugaga-world.myshopify.com/account', '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <ProductNav />
      <main className="min-h-[70vh] bg-warm-cream py-20 px-4">
        <div className="max-w-xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-elegant-charcoal/5">
          <div className="text-center mb-8">
            <h1 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-4">Track Your Package</h1>
            <p className="text-on-surface-variant font-body-md">
              Enter your tracking number or order ID below to see the latest status of your delivery.
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleTrackOrder(); }}>
            <div>
              <label htmlFor="trackingNumber" className="block text-label-sm font-bold tracking-widest uppercase text-elegant-charcoal mb-2">
                Tracking Number or Order ID
              </label>
              <input
                id="trackingNumber"
                type="text"
                placeholder="e.g. GG-123456789"
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl py-4 px-6 text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-label-sm font-bold tracking-widest uppercase text-elegant-charcoal mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl py-4 px-6 text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-elegant-charcoal text-white font-label-lg text-lg py-4 rounded-full shadow-lg hover:bg-black transition-all active:scale-95"
            >
              Track Order
            </button>
          </form>

          <div className="mt-10 p-6 bg-secondary-container/20 rounded-xl text-center">
            <h3 className="font-headline-md text-elegant-charcoal mb-2">Need help?</h3>
            <p className="text-sm text-on-surface-variant">
              If your tracking hasn&apos;t updated in 3 business days, please contact our 24/7 global support team at <a href="mailto:support@gugugagaworld.com" className="text-primary font-bold">support@gugugagaworld.com</a>.
            </p>
          </div>
        </div>
      </main>
      <ProductFooter />
    </>
  );
}
