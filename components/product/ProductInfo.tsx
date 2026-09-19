"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '../CartContext';
import { isShopifyEnabled, createCartAction } from '@/app/actions/cart';
import { useCurrency } from '../CurrencyContext';
import WishlistButton from '../wishlist/WishlistButton';
import { useRecentlyViewed } from './useRecentlyViewed';
import ProductAccordions from '../ProductAccordions';
import StickyCartBar from '../StickyCartBar';
import TrustBadges from '../TrustBadges';
import CountdownTimer from './CountdownTimer';

export default function ProductInfo({ product, policies, onVariantChange }: { product?: any, policies?: any, onVariantChange?: (variant: any) => void }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
  const { formatPrice } = useCurrency();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const { addViewedItem } = useRecentlyViewed();

  // Add to recently viewed on mount
  useEffect(() => {
    if (product) {
      addViewedItem({
        id: product.id,
        title: product.title,
        handle: product.handle,
        image: product.featuredImage?.url || '',
        price: product.price?.amount || '0',
        compareAtPrice: product.compareAtPrice?.amount || undefined,
        currencyCode: product.price?.currencyCode || 'USD',
      });
    }
  }, [product?.id]);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initialOptions: Record<string, string> = {};
    if (product?.variants?.length) {
      const firstAvailable = product.variants.find((v: any) => v.availableForSale) || product.variants[0];
      if (firstAvailable?.selectedOptions) {
        firstAvailable.selectedOptions.forEach((opt: any) => {
          initialOptions[opt.name] = opt.value;
        });
      }
    }
    return initialOptions;
  });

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
  }, [product?.id]);

  const handleOptionChange = (name: string, value: string) => {
    const newOptions = { ...selectedOptions, [name]: value };
    
    // Check if a variant exists with these exact new options
    let exactMatch = product?.variants?.find((v: any) => 
      v.selectedOptions?.every((opt: any) => newOptions[opt.name] === opt.value)
    );
    
    // If no exact match, find the first available variant that matches the newly clicked option
    if (!exactMatch && product?.variants) {
      const fallbackVariant = product.variants.find((v: any) => 
        v.selectedOptions?.some((opt: any) => opt.name === name && opt.value === value)
      );
      
      if (fallbackVariant && fallbackVariant.selectedOptions) {
        const validOptions: Record<string, string> = {};
        fallbackVariant.selectedOptions.forEach((opt: any) => {
          validOptions[opt.name] = opt.value;
        });
        setSelectedOptions(validOptions);
        return;
      }
    }

    setSelectedOptions(newOptions);
  };

  const currentVariant = React.useMemo(() => {
    if (!product?.variants) return null;
    return product.variants.find((variant: any) => {
      return variant.selectedOptions?.every((opt: any) => selectedOptions[opt.name] === opt.value);
    }) || product.variants[0];
  }, [product, selectedOptions]);

  React.useEffect(() => {
    if (onVariantChange && currentVariant) {
      onVariantChange(currentVariant);
    }
  }, [currentVariant, onVariantChange]);



  const title = product?.title || "The Pipsy Penguin Emotional Support Companion";
  const description = product?.description || "Meet Pipsy, your new favorite penguin plushie. Hand-stitched with ultra-premium cloud-touch velvet to alleviate stress and bring joy.";
  
  const rawPrice = currentVariant?.price ? parseFloat(currentVariant.price.amount) : (product?.price ? parseFloat(product.price.amount) : 89.00);
  
  // Fallback to show comparison price
  const compareAtPriceAmount = currentVariant?.compareAtPrice?.amount || product?.compareAtPrice?.amount;
  const rawOriginalPrice = compareAtPriceAmount ? parseFloat(compareAtPriceAmount) : null;
  
  const savePercent = rawOriginalPrice && rawPrice
    ? Math.round(((rawOriginalPrice - rawPrice) / rawOriginalPrice) * 100)
    : 0;

  const variantId = currentVariant?.id || "mock-variant-101";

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
      if (enabled && variantId && !variantId.startsWith('mock-')) {
        const cart = await createCartAction(variantId, quantity);
        if (cart && cart.checkoutUrl) {
          // Rewrite checkout URL to myshopify.com domain
          let checkoutUrl = cart.checkoutUrl;
          const MYSHOPIFY_HOST = 'puffy-penguin.myshopify.com';
          try {
            if (checkoutUrl.startsWith('/')) {
              checkoutUrl = `https://${MYSHOPIFY_HOST}${checkoutUrl}`;
            } else {
              const url = new URL(checkoutUrl);
              if (url.hostname !== MYSHOPIFY_HOST) {
                url.hostname = MYSHOPIFY_HOST;
                url.port = '';
                checkoutUrl = url.toString();
              }
            }
          } catch { /* use raw URL */ }
          window.location.href = checkoutUrl;
          return;
        }
      }
      
      // Fallback: Just open the cart drawer if express checkout is not available
      await addItem(variantId, quantity);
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
        <div className="flex justify-between items-start gap-4">
          <h1 className="font-display-lg text-4xl md:text-5xl leading-tight text-elegant-charcoal font-bold">{title}</h1>
          <button 
            onClick={() => {
              if (navigator.share && /mobile|android|iphone/i.test(navigator.userAgent)) {
                navigator.share({ title, url: window.location.href }).catch(console.error);
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard! You can now paste it to share.');
              }
            }}
            className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-colors shrink-0 border border-outline-variant/30 text-elegant-charcoal"
            aria-label="Share product"
            title="Share"
          >
            <span className="material-symbols-outlined text-[20px]">share</span>
          </button>
          {product?.id && <WishlistButton productId={product.id} className="w-10 h-10 border border-outline-variant/30" />}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mt-2">
          <span className="text-4xl md:text-5xl font-display-lg text-elegant-charcoal font-bold">{formatPrice(rawPrice * quantity)}</span>
          {rawOriginalPrice && rawOriginalPrice > rawPrice && (
            <span className="text-xl text-elegant-charcoal/40 line-through">{formatPrice(rawOriginalPrice * quantity)}</span>
          )}
          {savePercent > 0 && (
            <span className="text-sm font-bold text-[#22c55e]">Save {savePercent}%</span>
          )}
          <span className="text-sm text-elegant-charcoal/50 font-medium">* Inclusive Of All Taxes</span>
        </div>
        
        {savePercent > 0 && <CountdownTimer />}
        {/* Low Stock Indicator FOMO */}
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse mr-2"></span>
            <span className="text-sm font-bold text-red-500">Only {(product?.id?.charCodeAt(product.id.length - 1) % 9) + 3} left in stock - Order soon!</span>
          </div>
        </div>
      </div>

      {/* Description moved to Accordions */}



      {/* Variant Selection */}
      {product?.options && product.options.length > 0 && (
        <div className="flex flex-col gap-5">
          {product.options.map((option: any) => {
            if (option.name === 'Title' || option.values.length <= 1) return null;
            
            // Check if this option is a visual one (Color, Style, Design, etc.)
            const isVisualOption = ['Color', 'Style', 'Design', 'Pattern'].includes(option.name);

            return (
              <div key={option.name}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-label-sm uppercase tracking-wider text-elegant-charcoal/80 block">{option.name}</span>
                  {/* Only show the value text if it's not a generic CJ SKU code or if we just want to be cleaner */}
                  {!selectedOptions[option.name]?.match(/^[A-Z0-9]{5,}$/) && (
                    <span className="font-semibold text-elegant-charcoal text-sm">: {selectedOptions[option.name]}</span>
                  )}
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {option.values.map((val: string) => {
                    const isSelected = selectedOptions[option.name] === val;
                    
                    // Try to find a variant image for this specific option value
                    let variantImageUrl = null;
                    if (isVisualOption && product.variants) {
                      const matchingVariant = product.variants.find((v: any) => 
                        v.selectedOptions?.some((opt: any) => opt.name === option.name && opt.value === val) && v.image?.url
                      );
                      if (matchingVariant) {
                        variantImageUrl = matchingVariant.image.url;
                      }
                    }

                    if (variantImageUrl) {
                      // Render Amazon-style image swatch
                      return (
                        <button
                          key={val}
                          onClick={() => handleOptionChange(option.name, val)}
                          title={val}
                          className={`relative w-14 h-14 rounded-full overflow-hidden border-2 transition-all duration-200 ${
                            isSelected 
                              ? 'border-elegant-charcoal shadow-md scale-110 ring-2 ring-offset-2 ring-elegant-charcoal' 
                              : 'border-outline-variant/30 hover:border-elegant-charcoal/50 hover:scale-105 opacity-80 hover:opacity-100'
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img 
                            src={variantImageUrl} 
                            alt={val} 
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    }

                    // Fallback to text button
                    return (
                      <button
                        key={val}
                        onClick={() => handleOptionChange(option.name, val)}
                        className={`flex items-center px-5 py-2.5 rounded-xl font-bold border-2 transition-all ${
                          isSelected 
                            ? 'border-elegant-charcoal bg-elegant-charcoal text-white shadow-md' 
                            : 'border-outline-variant/30 bg-surface-container-low hover:border-elegant-charcoal/50 text-elegant-charcoal'
                        }`}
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

      {/* 3. The Buy Box — Uniseoul Style */}
      <div className="flex flex-col gap-5 mt-4">
        
        {/* Quantity + Add to Cart row */}
        <div className="flex items-center gap-4">
          {/* Quantity Selector with teal buttons */}
          <div className="flex items-center gap-0">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))} 
              className="w-12 h-12 bg-digital-lavender text-white rounded-full flex items-center justify-center text-2xl font-bold hover:opacity-90 transition-all"
            >
              −
            </button>
            <input 
              className="w-12 text-center border-none focus:ring-0 bg-transparent font-bold text-xl p-0" 
              type="number" 
              value={quantity} 
              readOnly
            />
            <button 
              onClick={() => setQuantity(quantity + 1)} 
              className="w-12 h-12 bg-digital-lavender text-white rounded-full flex items-center justify-center text-2xl font-bold hover:opacity-90 transition-all"
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <button 
            onClick={handleAddToCart}
            className={`flex-1 rounded-xl py-4 text-lg font-bold uppercase tracking-wider transition-all active:scale-95 ${
              cartState === 'added' ? 'bg-[#22c55e] text-white' : 'bg-elegant-charcoal text-white hover:bg-black'
            }`}
          >
            {cartState === 'idle' && 'ADD TO CART'}
            {cartState === 'adding' && 'ADDING...'}
            {cartState === 'added' && 'ADDED TO CART ✓'}
          </button>
        </div>

        {/* Trust signals under cart */}
        <div className="flex items-center justify-center gap-6 text-sm text-elegant-charcoal/70">
          <span className="flex items-center gap-1.5">
            <span className="text-[#22c55e]">✓</span> Superfast Delivery
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[#22c55e]">✓</span> Secure Payments
          </span>
        </div>
        
        {/* Express Checkout */}
        <button 
          onClick={handleExpressCheckout}
          disabled={checkoutLoading}
          className="w-full bg-[#00A896] text-white rounded-xl py-4 text-lg font-bold flex items-center justify-center gap-3 hover:bg-[#008f80] disabled:opacity-80 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">payments</span>
          {checkoutLoading ? 'REDIRECTING...' : 'BUY IT NOW'}
        </button>
      </div>

      {/* Trust & Policy Details */}
      <ProductAccordions descriptionHtml={product?.descriptionHtml || null} policies={policies} />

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
