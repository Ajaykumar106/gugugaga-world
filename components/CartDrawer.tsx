'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';
import { useCurrency } from './CurrencyContext';
import { fetchAllProducts } from '@/app/actions/products';
import './CartDrawer.css';

const FREE_SHIPPING_THRESHOLD = 150;
const CHRISTMAS_COUPON = 'GUGU10';

export default function CartDrawer() {
  const { lines, totalAmount, isOpen, closeCart, loading, updateItem, removeItem, goToCheckout, itemCount, checkoutUrl, addItem } = useCart();
  const { formatPrice: globalFormatPrice } = useCurrency();
  const [upsellProducts, setUpsellProducts] = useState<any[]>([]);
  const [upsellLoading, setUpsellLoading] = useState(false);
  const [addedUpsellId, setAddedUpsellId] = useState<string | null>(null);
  const [couponCopied, setCouponCopied] = useState(false);
  
  useEffect(() => {
    if (isOpen && upsellProducts.length === 0) {
      setUpsellLoading(true);
      fetchAllProducts()
        .then(res => {
          if (res.success && res.products.length > 0) {
            const shuffled = [...res.products].sort(() => 0.5 - Math.random());
            setUpsellProducts(shuffled.slice(0, 6));
          }
        })
        .catch(() => {})
        .finally(() => setUpsellLoading(false));
    }
  }, [isOpen, upsellProducts.length]);

  const handleCopyCoupon = () => {
    navigator.clipboard?.writeText(CHRISTMAS_COUPON).catch(() => {});
    setCouponCopied(true);
    setTimeout(() => setCouponCopied(false), 2000);
  };

  const currentTotal = totalAmount?.amount ? parseFloat(totalAmount.amount) : 0;
  const progressPercent = Math.min(100, (currentTotal / FREE_SHIPPING_THRESHOLD) * 100);
  const amountNeeded = FREE_SHIPPING_THRESHOLD - currentTotal;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="cart-backdrop" onClick={closeCart} />

      {/* Drawer */}
      <div className={`cart-drawer bg-white cart-drawer--open`}>
        <div className="cart-drawer__header border-b border-outline-variant/30 pb-4">
          <h2 className="font-display-lg text-2xl text-elegant-charcoal flex items-center gap-2">
            Your Cart {itemCount > 0 && <span className="bg-elegant-charcoal text-white text-sm w-6 h-6 rounded-full flex items-center justify-center font-bold">{itemCount}</span>}
          </h2>
          <button className="cart-drawer__close text-2xl hover:text-elegant-charcoal transition-colors" onClick={closeCart} aria-label="Close cart">✕</button>
        </div>

        {/* Gamification: Free Shipping Bar */}
        {lines.length > 0 && (
          <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant/20">
            {currentTotal >= FREE_SHIPPING_THRESHOLD ? (
              <div className="flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[#00A896]">flight_takeoff</span>
                <p className="text-center text-sm font-bold text-elegant-charcoal">
                  Congratulations! Your order qualifies for <span className="text-[#00A896]">FREE Worldwide Delivery 🌍</span>
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className="text-center text-sm font-bold text-elegant-charcoal">
                  Add <span className="text-[#00A896]">{globalFormatPrice(amountNeeded)}</span> more for <span className="text-[#00A896]">FREE Shipping!</span>
                </p>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#00A896] rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="cart-drawer__body flex-1 overflow-y-auto bg-white">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 px-6 text-center">
              <div className="text-8xl animate-bounce">🐧</div>
              <div className="space-y-2">
                <h3 className="font-display-lg text-2xl font-bold text-elegant-charcoal">Your cart is empty!</h3>
                <p className="text-on-surface-variant max-w-[250px] mx-auto">Looks like you haven't added any cute companions yet. Let's find you a friend!</p>
              </div>
              <button 
                className="bg-digital-lavender text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-digital-lavender/30 hover:scale-105 active:scale-95 transition-all mt-4 uppercase tracking-widest"
                onClick={closeCart}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {lines.map((item: any) => {
                const { id, quantity, merchandise } = item;
                const { title: variantTitle, price, product, image } = merchandise;
                const imgUrl = image?.url || product?.featuredImage?.url || '/products/plush.png';
                const lineTotal = globalFormatPrice(parseFloat(price.amount) * quantity);

                return (
                  <li key={id} className="cart-drawer__item">
                    <div className="cart-drawer__item-img">
                      <img src={imgUrl} alt={product?.title || variantTitle} />
                    </div>
                    <div className="cart-drawer__item-info">
                      <h4>{product?.title || 'Gugu Gaga Product'}</h4>
                      {variantTitle && variantTitle !== 'Default Title' && (
                        <p className="cart-drawer__variant">{variantTitle}</p>
                      )}
                      <p className="cart-drawer__price">{lineTotal}</p>
                      <div className="cart-drawer__quantity-controls">
                        <button
                          onClick={() => quantity > 1 ? updateItem(id, quantity - 1) : removeItem(id)}
                          disabled={loading}
                          aria-label="Decrease quantity"
                        >−</button>
                        <span>{quantity}</span>
                        <button
                          onClick={() => updateItem(id, quantity + 1)}
                          disabled={loading}
                          aria-label="Increase quantity"
                        >+</button>
                        <button
                          className="cart-drawer__remove material-symbols-outlined"
                          onClick={() => removeItem(id)}
                          disabled={loading}
                          aria-label="Remove item"
                        >delete</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Christmas Offer Strip */}
          {lines.length > 0 && (
            <div className="mx-4 mt-4 mb-1 rounded-xl border border-dashed border-[#00A896]/60 bg-[#00A896]/5 px-3.5 py-2.5 flex items-center justify-between gap-2 animate-fade-in">
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#00A896]">
                  Christmas Offer &bull; 10% Off
                </p>
                <p className="text-xs text-elegant-charcoal/80 truncate">
                  First order code: <strong>{CHRISTMAS_COUPON}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCoupon}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-white border border-[#00A896]/30 text-[11px] font-bold uppercase tracking-wider text-[#00A896] hover:bg-[#00A896] hover:text-white transition-colors"
              >
                {couponCopied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          )}

          {/* Upsells Section */}
          {lines.length > 0 && (upsellLoading || upsellProducts.length > 0) && (
            <div className="border-t border-outline-variant/20 mt-4 px-4 py-5 bg-surface-container-low">
              <h3 className="font-display-lg text-sm md:text-base text-elegant-charcoal font-bold mb-3.5 uppercase tracking-widest text-center">
                You May Also Like
              </h3>
              {upsellLoading ? (
                <div className="flex gap-3 overflow-hidden">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="min-w-[140px] rounded-xl bg-white p-2 border border-gray-100 animate-pulse">
                      <div className="aspect-square rounded-lg bg-gray-200 mb-2" />
                      <div className="h-3 bg-gray-200 rounded w-4/5 mb-1.5" />
                      <div className="h-3 bg-gray-200 rounded w-2/5 mb-2" />
                      <div className="h-7 bg-gray-200 rounded-lg w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 snap-x snap-mandatory scroll-smooth">
                  {upsellProducts.map(product => {
                    const imageSrc = product.featuredImage?.url || product.images?.[0]?.url;
                    const price = parseFloat(product.price?.amount || '0');
                    const variantId = product.variants?.[0]?.id || product.variantId || "";
                    const isAdded = addedUpsellId === product.id;
                    return (
                      <div
                        key={product.id}
                        className="min-w-[142px] max-w-[142px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 snap-start flex flex-col group transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <Link
                          href={`/products/${product.handle}`}
                          onClick={closeCart}
                          className="block relative aspect-square bg-[#F9F7FB] overflow-hidden"
                        >
                          {imageSrc && (
                            <img
                              src={imageSrc}
                              alt={product.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                            />
                          )}
                        </Link>
                        <div className="p-2.5 flex flex-col flex-grow">
                          <Link href={`/products/${product.handle}`} onClick={closeCart} className="block mb-2">
                            <p className="font-bold text-[11px] leading-snug text-elegant-charcoal line-clamp-2 mb-1 group-hover:text-[#00A896] transition-colors">
                              {product.title}
                            </p>
                            <p className="text-xs font-black text-elegant-charcoal">
                              {globalFormatPrice(price)}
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
                            className={`w-full py-1.5 rounded-lg font-bold text-[10px] uppercase tracking-wider mt-auto transition-all active:scale-95 ${
                              isAdded
                                ? 'bg-[#00A896] text-white'
                                : 'bg-elegant-charcoal text-white hover:bg-[#00A896]'
                            }`}
                          >
                            {isAdded ? 'Added!' : '+ Add'}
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
          <div className="cart-drawer__footer border-t border-outline-variant/20 bg-white p-6 pb-8 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">


            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-on-surface-variant">Subtotal</span>
              <strong className="text-xl text-elegant-charcoal">{globalFormatPrice(currentTotal)}</strong>
            </div>
            
            <p className="text-xs text-center text-on-surface-variant mb-4">Taxes and shipping calculated at checkout</p>
            
            {(() => {
              const validCheckoutUrl = checkoutUrl && checkoutUrl !== '#mock-checkout' ? checkoutUrl : null;
              return validCheckoutUrl ? (
                <a
                  href={validCheckoutUrl}
                  className="w-full bg-[#00A896] text-white rounded-full py-4 font-bold text-lg hover:bg-[#008f80] transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 mb-4 uppercase tracking-widest"
                >
                  <span className="material-symbols-outlined">lock</span>
                  SECURE CHECKOUT
                </a>
              ) : (
                <button
                  className="w-full bg-[#00A896] text-white rounded-full py-4 font-bold text-lg hover:bg-[#008f80] transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 mb-4 uppercase tracking-widest"
                  onClick={goToCheckout}
                  disabled={loading}
                >
                  <span className="material-symbols-outlined">lock</span>
                  {loading ? 'Processing...' : 'SECURE CHECKOUT'}
                </button>
              );
            })()}

            {/* Trust Badges under Checkout */}
            <div className="flex items-center justify-center gap-4 text-outline-variant mt-2">
              <span className="material-symbols-outlined text-[32px] opacity-70">credit_card</span>
              <span className="material-symbols-outlined text-[32px] opacity-70">account_balance</span>
              <span className="font-bold font-sans text-xl opacity-70 tracking-tighter italic">Pay</span>
              <span className="font-bold font-sans text-xl opacity-70 tracking-tighter">G Pay</span>
            </div>


          </div>
        )}
      </div>
    </>
  );
}
