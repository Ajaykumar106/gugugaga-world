export default function DemoCheckoutPage() {
  return (
    <div className="min-h-screen bg-warm-cream flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center border border-outline-variant/30">
        <div className="w-20 h-20 bg-digital-lavender/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl text-primary">lock</span>
        </div>
        <h1 className="font-display-lg text-3xl text-elegant-charcoal mb-4">Secure Checkout</h1>
        <p className="text-on-surface-variant font-body-md mb-8">
          This is a demonstration checkout environment. To process real transactions, you must connect your live Shopify Storefront API credentials.
        </p>
        <div className="space-y-4">
          <button className="w-full bg-elegant-charcoal text-white rounded-xl py-4 font-bold text-lg cursor-not-allowed opacity-80" disabled>
            Complete Order (Demo)
          </button>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-surface-container-low text-elegant-charcoal rounded-xl py-4 font-bold text-lg hover:bg-surface-container-high transition-colors"
          >
            Return to Store
          </button>
        </div>
      </div>
    </div>
  );
}
