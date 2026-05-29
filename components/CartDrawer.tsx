'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useCart } from './CartContext';
import { ShopifyCartLine } from '../lib/shopify';
import './CartDrawer.css';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, isLoading, updateQuantity } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!drawerRef.current || !overlayRef.current) return;

    if (isCartOpen) {
      document.body.style.overflow = 'hidden'; // prevent background scroll
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'block' });
      gsap.to(drawerRef.current, { x: 0, duration: 0.5, ease: 'power3.out' });
    } else {
      document.body.style.overflow = '';
      gsap.to(drawerRef.current, { x: '100%', duration: 0.4, ease: 'power2.in' });
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, display: 'none' });
    }
  }, [isCartOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div 
        ref={overlayRef}
        className={`cart-drawer__overlay ${isOpen ? 'active' : ''}`}
        onClick={closeCart}
      />
      <div 
        ref={drawerRef}
        className={`cart-drawer ${isOpen ? 'active' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-drawer__header">
          <h2 id="cart-title">Your Cart ({itemCount})</h2>
          <button 
            className="cart-drawer__close" 
            onClick={closeCart}
            aria-label="Close Cart"
          >
            ×
          </button>
        </div>

        <div className="cart-drawer__content">
          {lines.length === 0 ? (
            <div className="cart-drawer__empty">
              <p>Your cart is empty.</p>
              <button className="btn-primary" onClick={closeCart}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {lines.map((item: any) => {
                const merch = item.merchandise;
                const isVariant = merch.title && merch.title !== 'Default Title';
                const image = merch.image?.url || merch.product?.featuredImage?.url || '/products/plush.png';

                return (
                  <li key={item.id} className="cart-drawer__item">
                    <div className="cart-drawer__item-img">
                      <img src={image} alt={merch.product?.title || merch.title} />
                    </div>
                    <div className="cart-drawer__item-info">
                      <h4>{merch.product?.title || 'Gugugaga Product'}</h4>
                      {isVariant && <p className="cart-drawer__variant">{merch.title}</p>}
                      <p className="cart-drawer__price">{formatPrice(merch.price.amount, merch.price.currencyCode)}</p>
                      
                      <div className="cart-drawer__quantity-controls">
                        <button 
                          onClick={() => updateItem(item.id, Math.max(1, item.quantity - 1))}
                          aria-label="Decrease quantity"
                          disabled={loading || item.quantity <= 1}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                          onClick={() => updateItem(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          disabled={loading}
                        >
                          +
                        </button>
                        <button 
                          className="cart-drawer__remove"
                          onClick={() => removeItem(item.id)}
                          disabled={loading}
                          aria-label="Remove item"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <span>{formatPrice(totalAmount.amount, totalAmount.currencyCode)}</span>
            </div>
            <p className="cart-drawer__tax-note">Taxes and shipping calculated at checkout</p>
            <button 
              className="btn-primary cart-drawer__checkout"
              onClick={goToCheckout}
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Checkout securely'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
