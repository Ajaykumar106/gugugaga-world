'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductNav from './product/ProductNav';
import ProductFooter from './product/ProductFooter';
import { useCart } from './CartContext';
import { useCurrency } from './CurrencyContext';
import { CoffeeIcon } from './Icons';

const PRESET_AMOUNTS = [1, 3, 5, 10];

export default function CartPageClient() {
  const {
    lines,
    productLines,
    supportLine,
    supportVariantId,
    supportAmountDollars,
    setSupportAmount,
    totalAmount,
    loading,
    error,
    updateItem,
    removeItem,
    goToCheckout,
  } = useCart();
  const { formatPrice } = useCurrency();
  const [checked, setChecked] = useState(false);
  const [selectedDollars, setSelectedDollars] = useState(3);

  const isCoffeeActive = Boolean(supportLine) || checked;
  const activeDollars = supportAmountDollars > 0 ? supportAmountDollars : selectedDollars;

  useEffect(() => {
    if (supportAmountDollars > 0) {
      setSelectedDollars(supportAmountDollars);
      setChecked(true);
    } else if (!supportLine && supportVariantId) {
      setChecked(false);
    }
  }, [supportAmountDollars, supportLine, supportVariantId]);

  const handleToggle = async (next: boolean) => {
    if (next) {
      setChecked(true);
      if (supportVariantId) await setSupportAmount(selectedDollars || 3);
    } else {
      setChecked(false);
      if (supportLine) await setSupportAmount(0);
    }
  };

  const handleAmountChange = async (val: number) => {
    const clamped = Math.min(10, Math.max(1, Math.round(val)));
    setSelectedDollars(clamped);
    setChecked(true);
    if (supportVariantId) await setSupportAmount(clamped);
  };

  const totalNum = parseFloat(totalAmount?.amount || '0');
  const currency = totalAmount?.currencyCode || 'USD';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFDFC]">
      <ProductNav />
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 md:px-margin-desktop py-12 md:py-16">
        <h1 className="font-chibi text-3xl md:text-5xl text-elegant-charcoal mb-8 text-center">
          Your Gugu Gaga Cart
        </h1>

        {error && (
          <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-4 text-xs font-bold text-red-700 text-center">
            {error}
          </div>
        )}

        {lines.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
            <div className="text-6xl mb-4">🐧</div>
            <h2 className="font-bubble text-2xl text-elegant-charcoal mb-2">Your cart is empty</h2>
            <p className="text-sm text-elegant-charcoal/70 mb-7">
              Explore our Gugu Gaga penguin plushies, keychains, blankets, and desk mats!
            </p>
            <Link
              href="/collections/all"
              className="font-bubble inline-block bg-[#00A896] hover:bg-[#008f80] text-white px-8 py-4 rounded-full text-sm uppercase tracking-wider shadow-md transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm divide-y divide-gray-100">
              {productLines.map((item) => {
                const { id, quantity, merchandise } = item;
                const imgUrl =
                  merchandise.image?.url ||
                  merchandise.product?.featuredImage?.url ||
                  '/images/gugugaga-butterfly-logo.png';
                const linePrice = parseFloat(merchandise.price.amount) * quantity;
                return (
                  <div key={id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#F8F7F9] shrink-0">
                      <Image
                        src={imgUrl}
                        alt={merchandise.product?.title || merchandise.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${merchandise.product?.handle || ''}`}
                        className="font-bold text-sm text-elegant-charcoal hover:text-[#00A896] line-clamp-2"
                      >
                        {merchandise.product?.title}
                      </Link>
                      {merchandise.title !== 'Default Title' && (
                        <p className="text-xs text-gray-500 mt-0.5">{merchandise.title}</p>
                      )}
                      <p className="font-extrabold text-sm text-elegant-charcoal mt-1">
                        {formatPrice(linePrice, merchandise.price.currencyCode)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() =>
                            quantity > 1 ? updateItem(id, quantity - 1) : removeItem(id)
                          }
                          className="w-7 h-7 rounded-lg border border-gray-200 font-bold text-sm hover:border-[#00A896]"
                        >
                          −
                        </button>
                        <span className="text-xs font-bold px-2">{quantity}</span>
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => updateItem(id, quantity + 1)}
                          className="w-7 h-7 rounded-lg border border-gray-200 font-bold text-sm hover:border-[#00A896]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary + $1-$10 Buy Gugu Gaga a Coffee Support Checkmark */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-5">
              <div className="rounded-2xl border border-[#FFDD00]/80 bg-[#FFFDF0] p-4">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isCoffeeActive}
                    disabled={loading}
                    onChange={(e) => handleToggle(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#00A896] cursor-pointer"
                  />
                  <div className="flex-1">
                    <span className="font-bubble text-sm text-elegant-charcoal flex items-center gap-1.5">
                      <CoffeeIcon className="w-4 h-4 text-amber-600" />
                      Buy Gugu Gaga a Coffee
                    </span>
                    <p className="text-xs text-elegant-charcoal/70 mt-0.5">
                      Support Gugu Gaga ($1 – $10) added directly to your checkout total!
                    </p>
                  </div>
                </label>

                {isCoffeeActive && (
                  <div className="mt-3 pt-3 border-t border-amber-200/60 space-y-3">
                    <div className="grid grid-cols-4 gap-1.5">
                      {PRESET_AMOUNTS.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          disabled={loading}
                          onClick={() => handleAmountChange(amt)}
                          className={`py-1.5 rounded-lg text-xs font-bubble transition-all ${
                            activeDollars === amt
                              ? 'bg-elegant-charcoal text-white'
                              : 'bg-white border border-amber-200 text-elegant-charcoal'
                          }`}
                        >
                          ${amt}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={1}
                        max={10}
                        step={1}
                        value={activeDollars}
                        disabled={loading}
                        onChange={(e) => handleAmountChange(Number(e.target.value))}
                        className="flex-1 accent-[#00A896]"
                      />
                      <span className="text-sm font-extrabold text-elegant-charcoal min-w-[36px] text-right">
                        ${activeDollars}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between items-center text-base font-bold text-elegant-charcoal">
                  <span>Checkout Total</span>
                  <span className="text-xl">{formatPrice(totalNum, currency)}</span>
                </div>
                <p className="text-xs text-gray-500">
                  Server-verified pricing &bull; Free worldwide shipping on orders $50+
                </p>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={goToCheckout}
                className="font-bubble w-full bg-[#00A896] hover:bg-[#008f80] disabled:opacity-60 text-white py-4 rounded-full text-base uppercase tracking-wider shadow-lg transition-all"
              >
                {loading ? 'Updating...' : 'Proceed to Secure Checkout'}
              </button>
            </div>
          </div>
        )}
      </main>
      <ProductFooter />
    </div>
  );
}
