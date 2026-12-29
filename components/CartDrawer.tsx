'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from './CartContext';
import { useCurrency } from './CurrencyContext';
import { CoffeeIcon } from './Icons';
import { fetchAllProducts } from '@/app/actions/products';
import type { ShopifyProduct } from '@/lib/shopify-types';
import './CartDrawer.css';

const FREE_SHIPPING_THRESHOLD = 50;
const PRESET_COFFEE_AMOUNTS = [1, 3, 5, 10];

export default function CartDrawer() {
  const {
    lines,
    productLines,
    supportLine,
    supportVariantId,
    supportAmountDollars,
    setSupportAmount,
    totalAmount,
    isOpen,
    closeCart,
    loading,
    error,
    updateItem,
    removeItem,
    goToCheckout,
    itemCount,
    addItem,
  } = useCart();
  const { formatPrice: globalFormatPrice } = useCurrency();
  const [upsellProducts, setUpsellProducts] = useState<ShopifyProduct[]>([]);
  const [upsellLoading, setUpsellLoading] = useState(false);
  const [addedUpsellId, setAddedUpsellId] = useState<string | null>(null);
  const [pendingCoffeeChecked, setPendingCoffeeChecked] = useState(false);
  const [selectedCoffeeDollars, setSelectedCoffeeDollars] = useState<number>(3);

  // Keep UI checkbox & slider synced with live Shopify cart support line
  const isCoffeeChecked = Boolean(supportLine) || pendingCoffeeChecked;
  const activeCoffeeDollars = supportAmountDollars > 0 ? supportAmountDollars : selectedCoffeeDollars;

  useEffect(() => {
    if (supportAmountDollars > 0) {
      setSelectedCoffeeDollars(supportAmountDollars);
      setPendingCoffeeChecked(true);
    } else if (!supportLine && supportVariantId) {
      setPendingCoffeeChecked(false);
    }
  }, [supportAmountDollars, supportLine, supportVariantId]);

  useEffect(() => {
    if (!isOpen || upsellProducts.length > 0) return;
    let active = true;
    const loadUpsells = async () => {
      setUpsellLoading(true);
      try {
        const res = await fetchAllProducts();
        if (active && res.success && res.products.length > 0) {
          setUpsellProducts(res.products.slice(0, 6));
        }
      } catch {
        // Ignore upsell fetch failures
      } finally {
        if (active) setUpsellLoading(false);
      }
    };
    loadUpsells();
    return () => {
      active = false;
    };
  }, [isOpen, upsellProducts.length]);

  const handleToggleCoffee = async (checked: boolean) => {
    if (checked) {
      setPendingCoffeeChecked(true);
      const amt = selectedCoffeeDollars || 3;
      if (supportVariantId) {
        await setSupportAmount(amt);
      }
    } else {
      setPendingCoffeeChecked(false);
      if (supportLine) {
        await setSupportAmount(0);
      }
    }
  };

  const handleChangeCoffeeAmount = async (dollars: number) => {
    const clamped = Math.min(10, Math.max(1, Math.round(dollars)));
    setSelectedCoffeeDollars(clamped);
    setPendingCoffeeChecked(true);
    if (supportVariantId) {
      await setSupportAmount(clamped);
    }
  };

  const currentTotal = totalAmount?.amount ? parseFloat(totalAmount.amount) : 0;
  const supportLineCost = supportLine ? parseFloat(supportLine.cost?.totalAmount?.amount || '0') : 0;
  const merchandiseSubtotal = Math.max(0, currentTotal - supportLineCost);
  const cartCurrency = totalAmount?.currencyCode || 'USD';
  const thresholdInCartCurrency =
    cartCurrency === 'INR' ? FREE_SHIPPING_THRESHOLD * 84 : FREE_SHIPPING_THRESHOLD;
  const progressPercent = Math.min(100, (merchandiseSubtotal / thresholdInCartCurrency) * 100);
  const amountNeeded = Math.max(0, thresholdInCartCurrency - merchandiseSubtotal);

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-backdrop animate-fade-in" onClick={closeCart} />

      <div
        className="cart-drawer bg-white cart-drawer--open"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
      >
        <div className="cart-drawer__header border-b border-outline-variant/30 pb-4">
          <h2 className="font-display-lg text-2xl text-elegant-charcoal flex items-center gap-2">
            Your Cart{' '}
            {itemCount > 0 && (
              <span className="bg-elegant-charcoal text-white text-sm w-6 h-6 rounded-full flex items-center justify-center font-bold animate-pop-in">
                {itemCount}
              </span>
            )}
          </h2>
          <button
            className="cart-drawer__close text-2xl hover:text-elegant-charcoal transition-colors"
            onClick={closeCart}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-b border-red-200 px-5 py-3 text-xs font-semibold text-red-700 text-center">
            {error}
          </div>
        )}

        {/* Free Shipping Progress Bar ($50+ Worldwide Free Shipping) */}
        {productLines.length > 0 && (
          <div className="bg-surface-container-low px-6 py-3.5 border-b border-outline-variant/20">
            {merchandiseSubtotal >= thresholdInCartCurrency ? (
              <div className="flex items-center justify-center gap-2">
                <span
                  aria-hidden="true"
                  data-nosnippet=""
                  translate="no"
                  className="material-symbols-outlined text-[#00A896]"
                >
                  flight_takeoff
                </span>
                <p className="text-center text-sm font-bold text-elegant-charcoal">
                  Congratulations! Your order qualifies for{' '}
                  <span className="text-[#00A896]">FREE Worldwide Shipping</span>
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className="text-center text-sm font-bold text-elegant-charcoal">
                  Add{' '}
                  <span className="text-[#00A896]">
                    {globalFormatPrice(amountNeeded, cartCurrency)}
                  </span>{' '}
                  more for <span className="text-[#00A896]">FREE Worldwide Shipping!</span>
                </p>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#00A896] rounded-full transition-[width] duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="cart-drawer__body flex-1 overflow-y-auto bg-white">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 px-6 text-center">
              <div className="text-7xl animate-bounce">🐧</div>
              <div className="space-y-2">
                <h3 className="font-display-lg text-2xl font-bold text-elegant-charcoal">
                  Your cart is empty!
                </h3>
                <p className="text-on-surface-variant max-w-[260px] mx-auto">
                  Looks like you haven&apos;t added any Gugu Gaga companions yet. Let&apos;s find you a friend!
                </p>
              </div>
              <button
                className="font-bubble bg-digital-lavender text-white px-8 py-4 rounded-full font-semibold text-base shadow-lg shadow-digital-lavender/30 hover:scale-105 active:scale-95 transition-transform mt-2 uppercase tracking-wider"
                onClick={closeCart}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {productLines.map((item) => {
                const { id, quantity, merchandise } = item;
                const { title: variantTitle, price, product, image } = merchandise;
                const imgUrl =
                  image?.url || product?.featuredImage?.url || '/images/gugugaga-butterfly-logo.png';
                const lineTotal = globalFormatPrice(
                  parseFloat(price.amount) * quantity,
                  price.currencyCode
                );

                return (
                  <li key={id} className="cart-drawer__item animate-fade-in">
                    <div className="cart-drawer__item-img relative">
                      <Image
                        src={imgUrl}
                        alt={product?.title || variantTitle}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="cart-drawer__item-info">
                      <h4>{product?.title || 'Gugu Gaga Product'}</h4>
                      {variantTitle && variantTitle !== 'Default Title' && (
                        <p className="cart-drawer__variant">{variantTitle}</p>
                      )}
                      <p className="cart-drawer__price">{lineTotal}</p>
                      <div className="cart-drawer__quantity-controls">
                        <button
                          onClick={() =>
                            quantity > 1 ? updateItem(id, quantity - 1) : removeItem(id)
                          }
                          disabled={loading}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          onClick={() => updateItem(id, quantity + 1)}
                          disabled={loading}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                        <button
                          className="cart-drawer__remove material-symbols-outlined"
                          onClick={() => removeItem(id)}
                          disabled={loading}
                          aria-label="Remove item"
                          data-nosnippet=""
                          translate="no"
                        >
                          delete
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Buy Gugu Gaga a Coffee ($1 - $10) Optional Checkout Support Checkmark */}
          {lines.length > 0 && (
            <div className="mx-4 mt-4 mb-2 rounded-2xl border border-[#FFDD00]/80 bg-[#FFFDF0] p-3.5 shadow-sm animate-fade-in">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isCoffeeChecked}
                  disabled={loading}
                  onChange={(e) => handleToggleCoffee(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#00A896] focus:ring-[#00A896] accent-[#00A896] cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bubble text-xs sm:text-[13px] text-elegant-charcoal flex items-center gap-1.5">
                      <CoffeeIcon className="w-4 h-4 text-amber-600 shrink-0" />
                      Buy Gugu Gaga a Coffee (Support Us)
                    </span>
                    {isCoffeeChecked && (
                      <span className="text-xs font-extrabold text-[#00A896] bg-white px-2 py-0.5 rounded-full border border-[#00A896]/30">
                        +{globalFormatPrice(activeCoffeeDollars, 'USD')}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-elegant-charcoal/70 mt-0.5 leading-snug">
                    Add an optional $1–$10 creator tip directly to your checkout total!
                  </p>
                </div>
              </label>

              {isCoffeeChecked && (
                <div className="mt-3 pt-3 border-t border-amber-200/60 space-y-2.5">
                  {/* Preset Quick Pills */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {PRESET_COFFEE_AMOUNTS.map((amt) => {
                      const selected = activeCoffeeDollars === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          disabled={loading}
                          onClick={() => handleChangeCoffeeAmount(amt)}
                          className={`py-1.5 rounded-lg text-xs font-bubble transition-all ${
                            selected
                              ? 'bg-elegant-charcoal text-white shadow-sm'
                              : 'bg-white border border-amber-200 text-elegant-charcoal hover:border-[#00A896]'
                          }`}
                        >
                          ${amt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Smooth $1 - $10 Metric Slider + Stepper */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={loading || activeCoffeeDollars <= 1}
                      onClick={() => handleChangeCoffeeAmount(activeCoffeeDollars - 1)}
                      aria-label="Decrease support by $1"
                      className="w-7 h-7 rounded-lg bg-white border border-amber-200 font-bold text-sm text-elegant-charcoal hover:border-[#00A896] disabled:opacity-40"
                    >
                      −
                    </button>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={activeCoffeeDollars}
                      disabled={loading}
                      onChange={(e) => handleChangeCoffeeAmount(Number(e.target.value))}
                      aria-label="Support amount from $1 to $10"
                      className="flex-1 accent-[#00A896] cursor-pointer h-1.5"
                    />
                    <button
                      type="button"
                      disabled={loading || activeCoffeeDollars >= 10}
                      onClick={() => handleChangeCoffeeAmount(activeCoffeeDollars + 1)}
                      aria-label="Increase support by $1"
                      className="w-7 h-7 rounded-lg bg-white border border-amber-200 font-bold text-sm text-elegant-charcoal hover:border-[#00A896] disabled:opacity-40"
                    >
                      +
                    </button>
                    <span className="text-xs font-extrabold text-elegant-charcoal min-w-[34px] text-right">
                      ${activeCoffeeDollars}
                    </span>
                  </div>

                  {!supportVariantId && (
                    <p className="text-[11px] text-amber-800/80 leading-snug">
                      You can also enter your ${activeCoffeeDollars} tip in the <strong>Add tip</strong> box on the next checkout step or{' '}
                      <a
                        href="https://buymeacoffee.com/gugugagacn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-elegant-charcoal"
                      >
                        support on Buy Me a Coffee
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Upsells Section */}
          {productLines.length > 0 && (upsellLoading || upsellProducts.length > 0) && (
            <div className="border-t border-outline-variant/20 mt-4 px-4 py-5 bg-surface-container-low">
              <h3 className="font-display-lg text-sm md:text-base text-elegant-charcoal font-bold mb-3.5 uppercase tracking-widest text-center">
                You May Also Like
              </h3>
              {upsellLoading ? (
                <div className="flex gap-3 overflow-hidden">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="min-w-[140px] rounded-xl bg-white p-2 border border-gray-100 animate-pulse"
                    >
                      <div className="aspect-square rounded-lg bg-gray-200 mb-2" />
                      <div className="h-3 bg-gray-200 rounded w-4/5 mb-1.5" />
                      <div className="h-3 bg-gray-200 rounded w-2/5 mb-2" />
                      <div className="h-7 bg-gray-200 rounded-lg w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 snap-x snap-mandatory scroll-smooth">
                  {upsellProducts.map((product) => {
                    const imageSrc = product.featuredImage?.url || product.images?.[0]?.url;
                    const price = parseFloat(product.price?.amount || '0');
                    const variantId = product.variants?.[0]?.id || '';
                    const isAdded = addedUpsellId === product.id;
                    return (
                      <div
                        key={product.id}
                        className="min-w-[142px] max-w-[142px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 snap-start flex flex-col group transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5"
                      >
                        <Link
                          href={`/products/${product.handle}`}
                          onClick={closeCart}
                          className="block relative aspect-square bg-[#F9F7FB] overflow-hidden"
                        >
                          {imageSrc && (
                            <Image
                              src={imageSrc}
                              alt={product.title}
                              fill
                              sizes="142px"
                              className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                            />
                          )}
                        </Link>
                        <div className="p-2.5 flex flex-col flex-grow">
                          <Link
                            href={`/products/${product.handle}`}
                            onClick={closeCart}
                            className="block mb-2"
                          >
                            <p className="font-bold text-[11px] leading-snug text-elegant-charcoal line-clamp-2 mb-1 group-hover:text-[#00A896] transition-colors">
                              {product.title}
                            </p>
                            <p className="text-xs font-black text-elegant-charcoal">
                              {globalFormatPrice(price, product.price?.currencyCode)}
                            </p>
                          </Link>
                          <button
                            onClick={async (e) => {
                              e.preventDefault();
                              if (!variantId) return;
                              await addItem(variantId, 1);
                              setAddedUpsellId(product.id);
                              setTimeout(() => setAddedUpsellId(null), 1200);
                            }}
                            className={`w-full py-1.5 rounded-lg font-bold text-[10px] uppercase tracking-wider mt-auto transition-colors active:scale-95 ${
                              isAdded
                                ? 'bg-[#00A896] text-white'
                                : 'bg-elegant-charcoal text-white hover:bg-[#00A896]'
                            }`}
                          >
                            {isAdded ? 'Added ✓' : '+ Add'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="cart-drawer__footer border-t border-outline-variant/20 bg-white p-6 pb-7 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
            {supportLine && (
              <div className="flex justify-between items-center text-xs text-[#00A896] font-bold mb-1.5">
                <span>☕ Gugu Gaga Coffee Support</span>
                <span>+{globalFormatPrice(supportLineCost, cartCurrency)}</span>
              </div>
            )}
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold text-on-surface-variant">Checkout Total</span>
              <strong className="text-xl text-elegant-charcoal">
                {globalFormatPrice(currentTotal, cartCurrency)}
              </strong>
            </div>

            <p className="text-xs text-center text-on-surface-variant mb-4">
              Server-verified pricing &bull; Shipping calculated at checkout
            </p>

            <button
              type="button"
              onClick={goToCheckout}
              disabled={loading}
              className="font-bubble w-full bg-[#00A896] text-white rounded-full py-4 font-semibold text-lg hover:bg-[#008f80] disabled:opacity-60 transition-[background-color,transform] active:scale-95 shadow-lg flex items-center justify-center gap-2 mb-3 uppercase tracking-wider"
            >
              <span
                aria-hidden="true"
                data-nosnippet=""
                translate="no"
                className="material-symbols-outlined"
              >
                lock
              </span>
              {loading ? 'UPDATING CART...' : 'SECURE CHECKOUT'}
            </button>

            <div className="flex items-center justify-center gap-4 text-outline-variant mt-2">
              <span
                aria-hidden="true"
                data-nosnippet=""
                translate="no"
                className="material-symbols-outlined text-[28px] opacity-70"
              >
                credit_card
              </span>
              <span className="text-xs font-semibold text-gray-400">
                256-Bit SSL Encrypted Checkout
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
