"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useCart } from '../CartContext';
import { isShopifyEnabled, createCartAction } from '@/app/actions/cart';
import { normalizeCheckoutUrl } from '@/lib/shopify-types';
import { useCurrency } from '../CurrencyContext';
import WishlistButton from '../wishlist/WishlistButton';
import { useRecentlyViewed } from './useRecentlyViewed';
import ProductAccordions from '../ProductAccordions';
import StickyCartBar from '../StickyCartBar';
import type { ShopifyProduct, ShopifyVariant, ShopPolicies } from '@/lib/shopify-types';

/**
 * Formats raw supplier option values (e.g. `SBD300x700x2mm`, `z4`, `68PCS`)
 * into clean, customer-friendly labels while preserving the raw value for cart/SKU lookup.
 */
function formatOptionDisplayValue(
  optionName: string,
  rawValue: string,
  index: number,
  isVisualOption: boolean
): string {
  const trimmed = (rawValue || '').trim();
  if (!trimmed) return `Option ${index + 1}`;

  // 1. Leading factory SKU code glued onto 2D/3D dimensions (e.g. "SBD300x700x2mm", "MP-150x200cm")
  const leadingSkuDim = trimmed.match(
    /^[A-Za-z]{1,6}[-_\s]*(\d+(?:\.\d+)?\s*(?:mm|cm|m|in)?\s*[xX×*]\s*\d+(?:\.\d+)?(?:\s*[xX×*]\s*\d+(?:\.\d+)?)?\s*(?:mm|cm|m|in|inch|inches)?)$/i
  );
  if (leadingSkuDim) {
    return leadingSkuDim[1].replace(/\s*[xX×*]\s*/g, ' × ').trim();
  }

  // 2. Trailing factory SKU code glued onto dimensions (e.g. "300x700x2mm-SBD")
  const trailingSkuDim = trimmed.match(
    /^(\d+(?:\.\d+)?\s*[xX×*]\s*\d+(?:\.\d+)?(?:\s*[xX×*]\s*\d+(?:\.\d+)?)?\s*(?:mm|cm|m|in)?)[-_\s]+[A-Za-z]{1,6}\d{0,3}$/i
  );
  if (trailingSkuDim) {
    return trailingSkuDim[1].replace(/\s*[xX×*]\s*/g, ' × ').trim();
  }

  // 3. Pure dimensions without SKU prefix (e.g. "300x700x2mm", "150*200cm") — format clean multiplication sign
  if (/^\d+(?:\.\d+)?\s*[xX×*]\s*\d+/.test(trimmed)) {
    return trimmed.replace(/\s*[xX×*]\s*/g, ' × ');
  }

  // 4. Short cryptic color/style codes (e.g. "z1", "z4", "A2", "#03", "01")
  if (isVisualOption) {
    const shortCode = trimmed.match(/^(?:[a-zA-Z]{1,2}[-_#]?|#)0*(\d{1,2})$/);
    if (shortCode) {
      return `Style ${shortCode[1]}`;
    }
    if (/^0*(\d{1,2})$/.test(trimmed)) {
      return `Style ${parseInt(trimmed, 10)}`;
    }
  }

  // 5. Piece counts like "68PCS" -> "68 Pcs"
  const pcsMatch = trimmed.match(/^(\d+)\s*pcs$/i);
  if (pcsMatch) {
    return `${pcsMatch[1]} Pcs`;
  }

  // 6. Long opaque uppercase/hex SKU hashes -> clean numbered label
  if (/^[A-Z0-9]{7,}$/.test(trimmed)) {
    return `${isVisualOption ? 'Style' : optionName} ${index + 1}`;
  }

  return trimmed;
}

export default function ProductInfo({
  product,
  policies,
  onVariantChange,
}: {
  product?: ShopifyProduct;
  policies?: ShopPolicies | null;
  onVariantChange?: (variant: ShopifyVariant) => void;
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
  const [copiedShare, setCopiedShare] = useState(false);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initialOptions: Record<string, string> = {};
    if (product?.variants?.length) {
      const firstAvailable =
        product.variants.find((v) => v.availableForSale) || product.variants[0];
      if (firstAvailable?.selectedOptions) {
        firstAvailable.selectedOptions.forEach((opt) => {
          initialOptions[opt.name] = opt.value;
        });
      }
    }
    return initialOptions;
  });

  useEffect(() => {
    if (product?.variants?.length) {
      const firstAvailable =
        product.variants.find((v) => v.availableForSale) || product.variants[0];
      const initialOptions: Record<string, string> = {};
      if (firstAvailable?.selectedOptions) {
        firstAvailable.selectedOptions.forEach((opt) => {
          initialOptions[opt.name] = opt.value;
        });
      }
      const id = requestAnimationFrame(() => setSelectedOptions(initialOptions));
      return () => cancelAnimationFrame(id);
    }
  }, [product?.id, product?.variants]);

  const handleOptionChange = (name: string, value: string) => {
    const newOptions = { ...selectedOptions, [name]: value };

    const exactMatch = product?.variants?.find((v) =>
      v.selectedOptions?.every((opt) => newOptions[opt.name] === opt.value)
    );

    if (!exactMatch && product?.variants) {
      const fallbackVariant = product.variants.find((v) =>
        v.selectedOptions?.some((opt) => opt.name === name && opt.value === value)
      );

      if (fallbackVariant?.selectedOptions) {
        const validOptions: Record<string, string> = {};
        fallbackVariant.selectedOptions.forEach((opt) => {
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
    return (
      product.variants.find((variant) =>
        variant.selectedOptions?.every((opt) => selectedOptions[opt.name] === opt.value)
      ) || product.variants[0]
    );
  }, [product, selectedOptions]);

  useEffect(() => {
    if (onVariantChange && currentVariant) {
      onVariantChange(currentVariant);
    }
  }, [currentVariant, onVariantChange]);

  const title = product?.title || '';
  const priceCurrency =
    currentVariant?.price?.currencyCode || product?.price?.currencyCode || 'USD';
  const rawPrice = currentVariant?.price
    ? parseFloat(currentVariant.price.amount)
    : product?.price
    ? parseFloat(product.price.amount)
    : 0;

  const compareAtPriceAmount =
    currentVariant?.compareAtPrice?.amount || product?.compareAtPrice?.amount;
  const rawOriginalPrice = compareAtPriceAmount ? parseFloat(compareAtPriceAmount) : null;

  const savePercent =
    rawOriginalPrice && rawPrice && rawOriginalPrice > rawPrice
      ? Math.round(((rawOriginalPrice - rawPrice) / rawOriginalPrice) * 100)
      : 0;

  const variantId = currentVariant?.id || '';
  const isAvailable = currentVariant
    ? currentVariant.availableForSale !== false
    : product?.availableForSale !== false;

  const handleShare = () => {
    if (typeof window === 'undefined') return;
    if (navigator.share && /mobile|android|iphone/i.test(navigator.userAgent)) {
      navigator.share({ title, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const handleAddToCart = async () => {
    if (cartState !== 'idle' || !variantId || !isAvailable) return;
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
    if (checkoutLoading || !variantId || !isAvailable) return;
    setCheckoutLoading(true);
    try {
      const enabled = await isShopifyEnabled();
      if (enabled && variantId) {
        const cart = await createCartAction(variantId, quantity);
        const safeUrl = normalizeCheckoutUrl(cart?.checkoutUrl);
        if (safeUrl) {
          window.location.href = safeUrl;
          return;
        }
      }
      await addItem(variantId, quantity);
    } catch (err) {
      console.error('Express Checkout failed, adding to cart as fallback:', err);
      await addItem(variantId, quantity);
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Balanced Headline + Cohesive Wishlist & Share Action Pills */}
      <div className="flex flex-col gap-2.5 border-b border-gray-100 pb-4">
        <div className="flex justify-between items-start gap-3">
          <h1 className="font-poppins text-xl sm:text-2xl lg:text-[26px] leading-snug tracking-tight text-elegant-charcoal font-bold flex-1 min-w-0">
            {title}
          </h1>

          <div className="flex items-center gap-2 shrink-0 pt-0.5">
            {product?.id && (
              <WishlistButton
                productId={product.id}
                className="w-10 h-10 border border-gray-200 !bg-gray-50/90 hover:!bg-white hover:border-red-200"
                iconClassName="text-[20px] leading-none"
              />
            )}
            <div className="relative">
              <button
                type="button"
                onClick={handleShare}
                className="w-10 h-10 rounded-full bg-gray-50/90 hover:bg-white flex items-center justify-center transition-all border border-gray-200 hover:border-[#00A896]/40 text-gray-500 hover:text-[#00A896] shadow-sm"
                aria-label="Share product"
                title="Share link"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[19px] leading-none">
                  {copiedShare ? 'check' : 'share'}
                </span>
              </button>
              {copiedShare && (
                <span className="absolute -bottom-8 right-0 bg-elegant-charcoal text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow whitespace-nowrap animate-fade-in">
                  Copied!
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Price & Savings Hierarchy */}
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 mt-1">
          <span className="text-2xl sm:text-3xl font-extrabold text-elegant-charcoal tracking-tight">
            {formatPrice(rawPrice * quantity, priceCurrency)}
          </span>
          {rawOriginalPrice && rawOriginalPrice > rawPrice && (
            <span className="text-base sm:text-lg text-gray-400 line-through font-medium">
              {formatPrice(rawOriginalPrice * quantity, priceCurrency)}
            </span>
          )}
          {savePercent > 0 && (
            <span className="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2.5 py-0.5 rounded-full">
              Save {savePercent}%
            </span>
          )}
          <span className="text-xs text-gray-400 font-medium">Inclusive of all taxes</span>
        </div>

        {/* Real Stock Status */}
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className={`w-2 h-2 rounded-full ${
              isAvailable ? 'bg-[#22c55e]' : 'bg-red-500'
            }`}
          />
          <span
            className={`text-xs sm:text-sm font-semibold ${
              isAvailable ? 'text-[#16a34a]' : 'text-red-500'
            }`}
          >
            {isAvailable ? 'In Stock — Ships Worldwide with Tracking' : 'Currently Out of Stock'}
          </span>
        </div>
      </div>

      {/* 2. Redesigned Variant Selectors (Uniform Visual Swatches + Clean Metric Size Grid) */}
      {product?.options && product.options.length > 0 && (
        <div className="flex flex-col gap-5">
          {product.options.map((option) => {
            if (option.name === 'Title' || option.values.length <= 1) return null;

            const optLower = option.name.toLowerCase();
            const isVisualOption = ['color', 'colour', 'style', 'design', 'pattern', 'model'].some(
              (k) => optLower.includes(k)
            );
            const selectedRaw = selectedOptions[option.name] || option.values[0];
            const selectedIdx = Math.max(0, option.values.indexOf(selectedRaw));
            const selectedClean = formatOptionDisplayValue(
              option.name,
              selectedRaw,
              selectedIdx,
              isVisualOption
            );

            // Check if ANY option value has an associated variant image
            const optionImages = option.values.map((val) => {
              if (!isVisualOption || !product.variants) return null;
              const match = product.variants.find(
                (v) =>
                  v.selectedOptions?.some((o) => o.name === option.name && o.value === val) &&
                  v.image?.url
              );
              return match?.image?.url || null;
            });
            const hasAnyVisualSwatch = isVisualOption && optionImages.some(Boolean);
            const useCompactGrid = !hasAnyVisualSwatch && option.values.length >= 4;

            return (
              <div key={option.name} className="flex flex-col gap-2.5">
                {/* Option Header Row */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs uppercase tracking-wider text-gray-500">
                    {option.name}
                  </span>
                  <span className="text-xs font-bold text-elegant-charcoal bg-gray-100 px-2.5 py-1 rounded-full">
                    {selectedClean}
                  </span>
                </div>

                {hasAnyVisualSwatch ? (
                  /* Uniform Rounded-2xl Swatch Tiles (never mixes circle photos with random oval pills) */
                  <div className="flex flex-wrap gap-2.5">
                    {option.values.map((val, idx) => {
                      const isSelected = selectedOptions[option.name] === val;
                      const cleanLabel = formatOptionDisplayValue(
                        option.name,
                        val,
                        idx,
                        isVisualOption
                      );
                      const swatchUrl = optionImages[idx];

                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleOptionChange(option.name, val)}
                          title={cleanLabel}
                          aria-label={`${option.name}: ${cleanLabel}`}
                          className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 transition-all duration-200 flex items-center justify-center bg-[#F8F7F9] ${
                            isSelected
                              ? 'border-[#00A896] ring-2 ring-[#00A896]/30 shadow-md scale-[1.03]'
                              : 'border-gray-200 hover:border-[#00A896]/60 opacity-85 hover:opacity-100'
                          }`}
                        >
                          {swatchUrl ? (
                            <Image
                              src={swatchUrl}
                              alt={cleanLabel}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <span className="text-[11px] font-bold text-elegant-charcoal px-1.5 text-center leading-tight line-clamp-2">
                              {cleanLabel}
                            </span>
                          )}
                          {isSelected && (
                            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#00A896] text-white flex items-center justify-center shadow">
                              <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[11px] leading-none">
                                check
                              </span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  /* Clean Meaningful Metric Pill Grid (e.g. 300 × 700 × 2mm instead of SBD300x700x2mm) */
                  <div
                    className={
                      useCompactGrid
                        ? 'grid grid-cols-2 sm:grid-cols-3 gap-2'
                        : 'flex flex-wrap gap-2'
                    }
                  >
                    {option.values.map((val, idx) => {
                      const isSelected = selectedOptions[option.name] === val;
                      const cleanLabel = formatOptionDisplayValue(
                        option.name,
                        val,
                        idx,
                        isVisualOption
                      );

                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleOptionChange(option.name, val)}
                          className={`px-3 py-2.5 rounded-xl text-xs sm:text-[13px] transition-all text-center leading-snug ${
                            isSelected
                              ? 'border-2 border-[#00A896] bg-[#00A896]/10 text-[#007a6d] font-bold shadow-sm'
                              : 'border border-gray-200 bg-gray-50/70 hover:bg-white hover:border-[#00A896]/50 text-elegant-charcoal font-semibold'
                          }`}
                        >
                          {cleanLabel}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3. The Buy Box */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex items-center gap-3">
          {/* Compact Quantity Stepper */}
          <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50/80 p-1">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-lg bg-white text-elegant-charcoal shadow-sm flex items-center justify-center text-xl font-bold hover:text-[#00A896] transition-colors"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <input
              className="w-10 text-center border-none focus:ring-0 bg-transparent font-bold text-base p-0 text-elegant-charcoal"
              type="number"
              value={quantity}
              readOnly
              aria-label="Quantity"
            />
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 rounded-lg bg-white text-elegant-charcoal shadow-sm flex items-center justify-center text-xl font-bold hover:text-[#00A896] transition-colors"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {/* Add to Cart Bubble CTA */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!isAvailable || cartState === 'adding'}
            className={`font-bubble flex-1 rounded-xl py-3.5 px-5 text-sm sm:text-base font-semibold uppercase tracking-wider transition-[background-color,transform] active:scale-95 disabled:opacity-50 shadow-md ${
              cartState === 'added'
                ? 'bg-[#22c55e] text-white'
                : 'bg-elegant-charcoal text-white hover:bg-black'
            }`}
          >
            {!isAvailable
              ? 'SOLD OUT'
              : cartState === 'idle'
              ? 'ADD TO CART'
              : cartState === 'adding'
              ? 'ADDING...'
              : 'ADDED TO CART ✓'}
          </button>
        </div>

        {/* Express Checkout Bubble CTA */}
        <button
          type="button"
          onClick={handleExpressCheckout}
          disabled={!isAvailable || checkoutLoading}
          className="font-bubble w-full bg-[#00A896] text-white rounded-xl py-3.5 text-sm sm:text-base font-semibold uppercase tracking-wider flex items-center justify-center gap-2.5 hover:bg-[#008f80] disabled:opacity-50 transition-[background-color,transform] active:scale-95 shadow-md"
        >
          <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-xl">payments</span>
          {!isAvailable
            ? 'CURRENTLY UNAVAILABLE'
            : checkoutLoading
            ? 'REDIRECTING...'
            : 'BUY IT NOW'}
        </button>

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-6 text-xs text-elegant-charcoal/70 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="text-[#22c55e] font-bold">✓</span> Free Shipping Over $50
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[#22c55e] font-bold">✓</span> 30-Day Easy Returns
          </span>
        </div>
      </div>

      {/* 4. Product Overview, Specifications & Shopify Policies */}
      <ProductAccordions descriptionHtml={product?.descriptionHtml || null} policies={policies} />

      {/* Sticky Mobile Cart Bar */}
      <StickyCartBar
        title={title}
        price={formatPrice(rawPrice, priceCurrency)}
        onAdd={handleAddToCart}
        isAdding={cartState === 'adding'}
      />
    </div>
  );
}
