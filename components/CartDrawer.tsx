'use client';

import { useCart } from './CartContext';
import { useCurrency } from './CurrencyContext';
import './CartDrawer.css';

const FREE_SHIPPING_THRESHOLD = 150;

export default function CartDrawer() {
  const { lines, totalAmount, isOpen, closeCart, loading, updateItem, removeItem, goToCheckout, itemCount } = useCart();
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
      <div className={`cart-drawer cart-drawer--open`}>
        <div className="cart-drawer__header border-b border-outline-variant/20 pb-4">
          <h2 className="font-display-lg text-2xl text-elegant-charcoal flex items-center gap-2">
            Your Cart {itemCount > 0 && <span className="bg-primary text-white text-sm w-6 h-6 rounded-full flex items-center justify-center font-bold">{itemCount}</span>}
          </h2>
          <button className="cart-drawer__close text-2xl hover:text-primary transition-colors" onClick={closeCart} aria-label="Close cart">✕</button>
        </div>

        {/* Gamification: Free Shipping Bar */}
        {lines.length > 0 && (
          <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant/20">
            <p className="text-center text-sm font-bold text-elegant-charcoal mb-2">
              {amountNeeded > 0 
                ? <>You are <span className="text-primary">{globalFormatPrice(amountNeeded)}</span> away from <strong>FREE SHIPPING!</strong></>
                : <span className="text-soft-sage">🎉 You unlocked FREE Express Shipping!</span>
              }
            </p>
            <div className="h-2 w-full bg-white rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-digital-lavender transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%`, backgroundColor: progressPercent === 100 ? '#B2AC88' : '#E6E6FA' }}
              ></div>
            </div>
          </div>
        )}

        <div className="cart-drawer__body flex-1 overflow-y-auto bg-warm-cream">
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
                      <h4>{product?.title || 'Gugugaga Product'}</h4>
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
                          className="cart-drawer__remove"
                          onClick={() => removeItem(id)}
                          disabled={loading}
                          aria-label="Remove item"
                        >🗑</button>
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
            {/* In-Cart Upsell */}
            <div className="mb-6 border-b border-outline-variant/20 pb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-outline mb-3">You Might Also Like</p>
              <div className="flex items-center justify-between gap-4">
                <div className="w-12 h-12 bg-surface-container rounded-md overflow-hidden flex-shrink-0">
                  <img src="/images/texture.png" alt="Keychain" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-elegant-charcoal">Mini Pipsy Keychain</p>
                  <p className="text-xs text-on-surface-variant">{globalFormatPrice(15)}</p>
                </div>
                <button className="px-3 py-1 bg-surface-container-high rounded-full text-xs font-bold hover:bg-elegant-charcoal hover:text-white transition-colors">ADD</button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-on-surface-variant">Subtotal</span>
              <strong className="text-xl text-elegant-charcoal">{globalFormatPrice(currentTotal)}</strong>
            </div>
            
            <p className="text-xs text-center text-on-surface-variant mb-4">Taxes and shipping calculated at checkout</p>
            
            <button
              className="w-full bg-elegant-charcoal text-white rounded-full py-4 font-bold text-lg hover:bg-black transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 mb-4"
              onClick={goToCheckout}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'SECURE CHECKOUT'}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </button>

            {/* Trust Badges */}
            <div className="flex justify-center items-center gap-4 text-outline opacity-60">
              <svg className="w-8 h-6" viewBox="0 0 38 24" fill="currentColor"><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.3 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.3-3-3-3z" fill="#000"/><path d="M14.2 16.3l2.2-13.8h3.5L17.7 16.3h-3.5zM26.2 2.5c-2.7 0-4.6 1.5-4.7 3.5-.1 1.5 1.2 2.3 2.2 2.8 1.1.5 1.4.9 1.4 1.3 0 .7-.8 1-1.5 1-.9 0-1.5-.2-2.1-.5l-.3-.1-.5 3c.6.3 1.6.5 2.8.5 2.9 0 4.8-1.4 4.9-3.7 0-1.2-.7-2.1-2.1-2.8-1-.5-1.5-.8-1.5-1.3 0-.5.6-.9 1.4-.9.8 0 1.4.2 1.9.4l.2.1.4-2.8c-.5-.3-1.3-.6-2.5-.6zm6.8 0c-.6 0-1.2.4-1.4 1l-2.6 12.8h3.6l.7-2h4.5l.4 2h3.2L38 2.5h-3.2c-.3 0-.6.1-.8.4l-1 2zm1 3.5l1.1 3h-2.1l1-3zm-19.3-3.5L12 11.2l-1.3-8.7H7.1L10 16.3h3.7l4.5-13.8h-3.5z" fill="#fff"/></svg>
              <svg className="w-8 h-6" viewBox="0 0 38 24" fill="currentColor"><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.3 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.3-3-3-3z" fill="#000"/><path d="M12.4 17.5h1.9l-2-12h-2c-.4 0-.8.2-1 .6l-4.2 11.4h2l.4-1.1h4.5l.4 1.1zM9.4 14.7l1.5-4.2 1.4 4.2H9.4zM24 11.8c-.1-1.3-1-2.3-2.3-2.6-.9-.2-2.8-.2-2.8-.2l.1-3h4.9l.1-1.8H17L16 17.5h2.2l.2-2.7h1.4c2.2 0 4.2-1.2 4.2-3zM18.4 13l.2-2.8s1.6 0 2.2.1c.6.1 1.1.7 1.1 1.4 0 .7-.5 1.2-1.1 1.3-.4 0-2.4 0-2.4 0zM35.6 15.6c0 1.1-1 2-2.1 2H27l1.1-12h2l-1 10.3h4.4c1.1 0 2.1-.9 2.1-2V15.6z" fill="#fff"/></svg>
              <svg className="w-8 h-6" viewBox="0 0 38 24" fill="currentColor"><path d="M35 0H3C1.3 0 0 1.3 0 3v18c0 1.7 1.3 3 3 3h32c1.7 0 3-1.3 3-3V3c0-1.7-1.3-3-3-3z" fill="#000"/><path d="M17.1 14.5c0 1.9-1.5 3.4-3.4 3.4s-3.4-1.5-3.4-3.4 1.5-3.4 3.4-3.4 3.4 1.5 3.4 3.4zm10.7 0c0 1.9-1.5 3.4-3.4 3.4s-3.4-1.5-3.4-3.4 1.5-3.4 3.4-3.4 3.4 1.5 3.4 3.4zm-14.1 0c0-2.2 1.3-4.1 3.2-5.1-.3-.1-.7-.2-1.1-.2-2.9 0-5.3 2.4-5.3 5.3s2.4 5.3 5.3 5.3c.4 0 .8-.1 1.1-.2-1.9-1-3.2-2.9-3.2-5.1zm10.7 0c0-2.2 1.3-4.1 3.2-5.1-.3-.1-.7-.2-1.1-.2-2.9 0-5.3 2.4-5.3 5.3s2.4 5.3 5.3 5.3c.4 0 .8-.1 1.1-.2-1.9-1-3.2-2.9-3.2-5.1z" fill="#fff"/></svg>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
