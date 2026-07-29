import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata = {
  title: "Track Your Order - Gugu Gaga World",
  description: "Track your premium plushie or accessory order.",
};

export default function TrackOrderPage() {
  return (
    <>
      <ProductNav />
      <main className="min-h-screen bg-surface-container-lowest">
        <div className="max-w-3xl mx-auto px-4 py-16 md:py-24">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-outline-variant/20 text-center">
            <div className="w-16 h-16 bg-[#00A896]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[#00A896] text-3xl">local_shipping</span>
            </div>
            
            <h1 className="font-display-lg text-3xl md:text-4xl font-bold text-elegant-charcoal mb-4">
              Track Your Companion
            </h1>
            
            <p className="font-body-md text-on-surface-variant mb-8 max-w-lg mx-auto">
              Please check the email you provided during checkout for your tracking link. If you have your tracking number, you can also track it directly on the carrier's website.
            </p>
            
            <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20 max-w-md mx-auto mb-8 text-left">
              <h3 className="font-bold text-elegant-charcoal mb-2">Need help with your order?</h3>
              <p className="text-sm text-on-surface-variant mb-4">
                Our support team is here to assist you 24/7.
              </p>
              <a 
                href="mailto:support@gugugagaworld.com" 
                className="inline-flex items-center gap-2 text-digital-lavender font-bold hover:underline"
              >
                <span className="material-symbols-outlined text-sm">mail</span>
                support@gugugagaworld.com
              </a>
            </div>

            <a 
              href="/account/login"
              className="inline-block bg-elegant-charcoal text-white rounded-full px-8 py-4 font-bold text-sm uppercase tracking-widest hover:bg-digital-lavender transition-all shadow-lg"
            >
              Log in to view orders
            </a>
          </div>
        </div>
      </main>
      <ProductFooter />
    </>
  );
}
