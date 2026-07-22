'use client';

import { useCart } from './CartContext';
import { useCurrency } from './CurrencyContext';
import './CartDrawer.css';

const FREE_SHIPPING_THRESHOLD = 150;

export default function CartDrawer() {
  const { lines, totalAmount, isOpen, closeCart, loading, updateItem, removeItem, goToCheckout, itemCount, checkoutUrl } = useCart();
  const { formatPrice: globalFormatPrice } = useCurrency();
  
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
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">🐧</div>
              <p>Your cart is empty!</p>
              <button className="cart-drawer__empty-btn" onClick={closeCart}>Continue Shopping</button>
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
        </div>

        {lines.length > 0 && (
          <div className="cart-drawer__footer border-t border-outline-variant/20 bg-white p-6 pb-8 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">


            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-on-surface-variant">Subtotal</span>
              <strong className="text-xl text-elegant-charcoal">{globalFormatPrice(currentTotal)}</strong>
            </div>
            
            <p className="text-xs text-center text-on-surface-variant mb-4">Taxes and shipping calculated at checkout</p>
            
            {(() => {
              // Fix checkout URL routing issue:
              // If Shopify is configured with a custom domain that matches the Next.js deployment,
              // the checkoutUrl will point to Next.js and cause a 404. We must ensure it directs to Shopify.
              let validCheckoutUrl = checkoutUrl && checkoutUrl !== '#mock-checkout' ? checkoutUrl : null;
              
              if (validCheckoutUrl && process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN) {
                try {
                  const url = new URL(validCheckoutUrl);
                  const shopifyDomain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
                  // If the shopify domain is different from the returned checkout domain (e.g. custom domain collision)
                  if (url.hostname !== shopifyDomain) {
                    url.hostname = shopifyDomain;
                    validCheckoutUrl = url.toString();
                  }
                } catch (e) {
                  console.error("Failed to parse checkout URL", e);
                }
              }

              return validCheckoutUrl ? (
                <a
                  href={validCheckoutUrl}
                  className="w-full bg-elegant-charcoal text-white rounded-full py-4 font-bold text-lg hover:bg-[#00A896] transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 mb-4 uppercase tracking-widest"
                >
                  SECURE CHECKOUT
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </a>
              ) : (
                <button
                  className="w-full bg-elegant-charcoal text-white rounded-full py-4 font-bold text-lg hover:bg-black transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 mb-4"
                  onClick={goToCheckout}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'SECURE CHECKOUT'}
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </button>
              );
            })()}


          </div>
        )}
      </div>
    </>
  );
}
