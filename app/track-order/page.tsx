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
          </div>
          <div className="text-center space-y-6">
            <button 
              onClick={handleTrackOrder}
              className="w-full bg-elegant-charcoal text-white font-label-lg text-lg py-4 rounded-full shadow-lg hover:bg-black transition-all active:scale-95"
            >
              Login to View Orders
            </button>
            <p className="text-sm text-on-surface-variant mt-4">
              You will be redirected to our secure Shopify portal to view your order history and tracking links.
            </p>
          </div>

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
