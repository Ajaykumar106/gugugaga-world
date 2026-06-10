"use client";

import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { isShopifyEnabled, createCartAction } from '@/app/actions/cart';
import { useCurrency } from '../CurrencyContext';
import ProductAccordions from '../ProductAccordions';
import StickyCartBar from '../StickyCartBar';
import TrustBadges from '../TrustBadges';

export default function ProductInfo({ product }: { product?: any }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
  const { formatPrice } = useCurrency();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (product?.variants?.length) {
      const firstAvailable = product.variants.find((v: any) => v.availableForSale) || product.variants[0];
      const initialOptions: Record<string, string> = {};
      if (firstAvailable?.selectedOptions) {
        firstAvailable.selectedOptions.forEach((opt: any) => {
          initialOptions[opt.name] = opt.value;
        });
      }
      setSelectedOptions(initialOptions);
    }
  }, [product]);

  const handleOptionChange = (name: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [name]: value }));
  };

  const currentVariant = React.useMemo(() => {
    if (!product?.variants) return null;
    return product.variants.find((variant: any) => {
      return variant.selectedOptions?.every((opt: any) => selectedOptions[opt.name] === opt.value);
    }) || product.variants[0];
  }, [product, selectedOptions]);

  // Scarcity & Urgency random generators (mocked for demo)
  const [viewingCount, setViewingCount] = useState(12);
  const [stockLeft, setStockLeft] = useState(8);

  React.useEffect(() => {
    setViewingCount(Math.floor(Math.random() * 15) + 5);
    setStockLeft(Math.floor(Math.random() * 12) + 3);
  }, []);

  const title = product?.title || "The Pipsy Penguin Emotional Support Companion";
  const description = product?.description || "Meet Pipsy, your new favorite penguin plushie. Hand-stitched with ultra-premium cloud-touch velvet to alleviate stress and bring joy.";
  
  const rawPrice = currentVariant?.price ? parseFloat(currentVariant.price.amount) : (product?.price ? parseFloat(product.price.amount) : 89.00);
  
  // Fallback to show comparison price
  const compareAtPriceAmount = currentVariant?.compareAtPrice?.amount || product?.compareAtPrice?.amount;
  const rawOriginalPrice = compareAtPriceAmount ? parseFloat(compareAtPriceAmount) : 115.00;
  
  const savePercent = rawOriginalPrice && rawPrice
    ? Math.round(((rawOriginalPrice - rawPrice) / rawOriginalPrice) * 100)
    : 22;

  const variantId = currentVariant?.id || "gid://shopify/ProductVariant/101";

  const handleAddToCart = async () => {
    if (cartState !== 'idle') return;
    setCartState('adding');
    try {
      await addItem(variantId, quantity);
      setCartState('added');
      setTimeout(() => {
        setCartState('idle');
      }, 2000);
    } catch (e) {
      console.error(e);
      setCartState('idle');
    }
  };

  const handleExpressCheckout = async () => {
    if (checkoutLoading) return;
    setCheckoutLoading(true);
    try {
      const enabled = await isShopifyEnabled();
      if (enabled && variantId && !variantId.includes('101')) {
        const newCart = await createCartAction(variantId, quantity);
        if (newCart?.checkoutUrl) {
          window.location.href = newCart.checkoutUrl;
          return;
        }
      }
      // Mock / fallback checkout
      alert('This is a demo checkout. Real checkout redirects directly to Shopify in Vercel production.');
    } catch (err) {
      console.error('Express Checkout failed, adding to cart as fallback:', err);
      await addItem(variantId, quantity);
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Title and Price First */}
      <div className="flex flex-col gap-2">
        <h1 className="font-display-lg text-4xl md:text-5xl leading-tight text-elegant-charcoal font-bold" dangerouslySetInnerHTML={{ __html: title }}></h1>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mt-2">
          <span className="text-4xl md:text-5xl font-display-lg text-elegant-charcoal font-bold">{formatPrice(rawPrice)}</span>
          {rawOriginalPrice > rawPrice && (
            <span className="text-xl text-elegant-charcoal/40 line-through">{formatPrice(rawOriginalPrice)}</span>
          )}
        </div>
      </div>

      {/* 2. Review Stars & Description */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center text-primary">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="ml-2 text-label-sm font-label-sm text-elegant-charcoal/80 font-bold">4.9 (248 reviews)</span>
          </div>
        </div>
        <p className="font-body-md md:font-body-lg text-lg text-elegant-charcoal/90">{description}</p>
      </div>

      {/* Urgency & Scarcity Banner */}
      <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2 text-orange-600 font-bold text-sm">
          <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg>
          <span>Selling Fast! Only {stockLeft} left in stock.</span>
        </div>
        <div className="flex items-center gap-2 text-elegant-charcoal/70 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          <span><strong>{viewingCount} people</strong> are viewing this right now.</span>
        </div>
      </div>

      {/* Delivery Estimate */}
      <div className="flex items-start gap-3 p-4 bg-surface-container-lowest border border-outline-variant/30 rounded-lg shadow-sm">
        <div className="mt-1 text-primary">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        </div>
        <div>
          <p className="font-bold text-sm text-elegant-charcoal">Estimated Delivery</p>
          <p className="text-sm text-on-surface-variant">Order now to receive by <strong>{new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</strong>.</p>
        </div>
      </div>

      {/* Sensory UX: Softness Scale */}
      <div className="bg-surface-container-low p-8 rounded-lg space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-label-lg text-label-lg text-elegant-charcoal uppercase tracking-widest">Tactile Profile</h3>
          <span className="text-primary font-bold">Cloud-Touch Velvet</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-label-sm text-elegant-charcoal/60">
            <span>Softness Level</span>
            <span>Ultra-Squish (5/5)</span>
          </div>
          <div className="flex gap-2 group">
            {[1, 2, 3, 4, 5].map((level) => (
              <div 
                key={level} 
                className={`h-4 flex-1 rounded-full bg-digital-lavender softness-meter-node hover:scale-y-150 transition-transform ${level === 5 ? 'ring-2 ring-primary ring-offset-2' : ''}`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Variant Selection */}
      {product?.options && product.options.some((opt: any) => opt.name !== 'Title' && opt.values.length > 1) && (
        <div className="flex flex-col gap-4">
          {product.options.map((option: any) => {
            if (option.name === 'Title' || option.values.length <= 1) return null;
            return (
              <div key={option.name}>
                <span className="font-bold text-label-sm uppercase tracking-wider text-elegant-charcoal/80 block mb-2">{option.name}</span>
                <div className="flex flex-wrap gap-2">
                  {option.values.map((val: string) => {
                    const isSelected = selectedOptions[option.name] === val;
                    return (
                      <button
                        key={val}
                        onClick={() => handleOptionChange(option.name, val)}
                        className={`px-4 py-2 rounded-lg font-bold border-2 transition-colors ${isSelected ? 'border-elegant-charcoal bg-elegant-charcoal text-white' : 'border-outline-variant/30 bg-surface-container-low hover:border-elegant-charcoal/50 text-elegant-charcoal'}`}
                      >
                        {val}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* 3. The Buy Box (Massive & High Contrast) */}
      <div className="flex flex-col gap-4 bg-surface-container-lowest p-0 md:p-6 rounded-xl md:border md:border-outline-variant/30 mt-4">
        
        {/* Quantity */}
        <div className="flex items-center border-2 border-elegant-charcoal/20 rounded-xl px-4 py-2 w-full max-w-[140px] mb-2">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-2xl font-bold w-10 h-10 flex items-center justify-center hover:bg-surface-container-low rounded-lg transition-colors">-</button>
          <input 
            className="w-full text-center border-none focus:ring-0 bg-transparent font-bold text-xl p-0" 
            type="number" 
            value={quantity} 
            readOnly
          />
          <button onClick={() => setQuantity(quantity + 1)} className="text-2xl font-bold w-10 h-10 flex items-center justify-center hover:bg-surface-container-low rounded-lg transition-colors">+</button>
        </div>

        {/* Massive Add to Cart */}
        <button 
          onClick={handleAddToCart}
          className={`w-full rounded-xl py-5 text-xl font-bold transition-colors ${
            cartState === 'added' ? 'bg-[#22c55e] text-white' : 'bg-elegant-charcoal text-white hover:bg-black'
          }`}
        >
          {cartState === 'idle' && 'ADD TO CART'}
          {cartState === 'adding' && 'ADDING...'}
          {cartState === 'added' && 'ADDED TO CART ✓'}
        </button>
        
        {/* Express Checkout */}
        <button 
          onClick={handleExpressCheckout}
          disabled={checkoutLoading}
          className="w-full bg-[#5A31F4] text-white rounded-xl py-5 text-lg font-bold flex items-center justify-center gap-3 hover:opacity-90 disabled:opacity-80"
        >
          <span className="material-symbols-outlined">payments</span>
          {checkoutLoading ? 'REDIRECTING...' : 'BUY IT NOW'}
        </button>
      </div>

      {/* High Visibility Trust Signals */}
      <div className="py-2">
        <TrustBadges />
      </div>

      {/* AR CTA */}
      <div className="p-6 border-2 border-dashed border-soft-sage/30 rounded-lg flex items-center justify-between group cursor-pointer hover:border-soft-sage transition-colors">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-soft-sage/10 flex items-center justify-center text-soft-sage">
            <span className="material-symbols-outlined">view_in_ar</span>
          </div>
          <div>
            <h4 className="font-bold text-body-md">View in your space</h4>
            <p className="text-label-sm text-elegant-charcoal/60">Using Augmented Reality</p>
          </div>
        </div>
        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
      </div>

      {/* Trust & Policy Details */}
      <ProductAccordions descriptionHtml={product?.descriptionHtml || null} />

      {/* Sticky Cart on Mobile */}
      <StickyCartBar 
        title={title}
        price={formatPrice(rawPrice)}
        onAdd={handleAddToCart}
        isAdding={cartState === 'adding'}
      />
    </div>
  );
}
