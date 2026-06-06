"use client";

import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { isShopifyEnabled, createCartAction } from '@/app/actions/cart';

export default function ProductInfo({ product }: { product?: any }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const title = product?.title || "The Pipsy Penguin Emotional Support Companion";
  const description = product?.description || "Designed as more than a toy—Pipsy is a tactile sanctuary. Hand-stitched with ultra-premium cloud-touch velvet to alleviate stress and anchor your space in comfort.";
  
  const price = product?.price ? `$${parseFloat(product.price.amount).toFixed(2)}` : "$89.00";
  
  // Fallback to show comparison price
  const compareAtPrice = product?.variants?.[0]?.compareAtPrice || product?.compareAtPrice;
  const originalPrice = compareAtPrice ? `$${parseFloat(compareAtPrice.amount).toFixed(2)}` : "$115.00";
  const savePercent = compareAtPrice && product?.price
    ? Math.round(((parseFloat(compareAtPrice.amount) - parseFloat(product.price.amount)) / parseFloat(compareAtPrice.amount)) * 100)
    : 22;

  const variantId = product?.variants?.[0]?.id || "gid://shopify/ProductVariant/101";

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
    <div className="space-y-10">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-soft-sage/20 text-soft-sage text-label-sm rounded-full font-label-sm">New Collection</span>
          <div className="flex items-center text-primary">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="ml-2 text-label-sm font-label-sm text-elegant-charcoal/60">4.9 (248 reviews)</span>
          </div>
        </div>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg leading-tight text-elegant-charcoal" dangerouslySetInnerHTML={{ __html: title }}></h1>
        <p className="font-body-md md:font-body-lg text-body-md md:text-body-lg text-primary/80 max-w-lg">{description}</p>
      </div>

      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <span className="text-headline-lg md:text-display-lg font-display-lg text-elegant-charcoal">{price}</span>
        <span className="text-body-md text-elegant-charcoal/40 line-through">{originalPrice}</span>
        <span className="px-2 py-0.5 bg-error-container text-on-error-container rounded text-label-sm font-bold">Save {savePercent}%</span>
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

      {/* Checkout Widget */}
      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="flex items-center border border-outline-variant rounded-full px-6 py-2 bg-warm-cream">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-xl font-bold hover:text-primary transition-colors">-</button>
            <input 
              className="w-12 text-center border-none focus:ring-0 bg-transparent font-bold" 
              type="number" 
              value={quantity} 
              readOnly
            />
            <button onClick={() => setQuantity(quantity + 1)} className="text-xl font-bold hover:text-primary transition-colors">+</button>
          </div>
          <button 
            onClick={handleAddToCart}
            className={`flex-1 rounded-full py-4 font-label-lg text-label-lg transition-all shadow-lg shadow-primary/20 scale-100 active:scale-95 ${
              cartState === 'added' ? 'bg-soft-sage text-white' : 'bg-primary text-warm-cream hover:bg-elegant-charcoal'
            } ${cartState === 'adding' ? 'opacity-80' : ''}`}
          >
            {cartState === 'idle' && 'ADD TO SANCTUARY'}
            {cartState === 'adding' && 'ADDING TO BAG...'}
            {cartState === 'added' && 'ADDED TO SANCTUARY ✓'}
          </button>
        </div>
        
        <button 
          onClick={handleExpressCheckout}
          disabled={checkoutLoading}
          className="w-full bg-[#5A31F4] text-white rounded-full py-4 font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-opacity disabled:opacity-80 active:scale-98 transition-transform"
        >
          <span className="material-symbols-outlined">payments</span>
          {checkoutLoading ? 'REDIRECTING TO SECURE CHECKOUT...' : 'EXPRESS CHECKOUT'}
        </button>
        
        <div className="flex items-center justify-center gap-4 py-4 opacity-40">
          <span className="material-symbols-outlined">shutter_speed</span>
          <span className="text-label-sm">Free Express Shipping on Orders Over $150</span>
        </div>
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
    </div>
  );
}
