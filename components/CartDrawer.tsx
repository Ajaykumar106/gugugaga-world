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

  const items: ShopifyCartLine[] = cart?.lines?.edges || [];
  
  // Calculate total (mocked or from real data)
  const total = items.reduce((acc: number, item: ShopifyCartLine) => {
    const price = parseFloat(item.node.merchandise.price.amount);
    return acc + (price * item.node.quantity);
  }, 0);

  return (
    <>
      <div 
        ref={overlayRef} 
        className="cart-overlay" 
        onClick={closeCart} 
        aria-hidden="true"
        style={{ display: 'none', opacity: 0 }}
      />
      
      <div 
        ref={drawerRef} 
        className="cart-drawer"
        style={{ transform: 'translateX(100%)' }}
      >
        <div className="cart-drawer__header">
          <h2>Your Cart</h2>
          <button onClick={closeCart} className="cart-drawer__close" aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <span className="cart-drawer__empty-icon">🐧</span>
              <p>Your cart is empty!</p>
              <button className="cart-drawer__empty-btn" onClick={closeCart}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {items.map((item: ShopifyCartLine, i: number) => {
                const merch = item.node.merchandise;
                const isVariant = merch.title && merch.title !== 'Default Title';
                const image = merch.image?.url || '/products/plush.png';

                return (
                  <li key={item.node.id} className="cart-drawer__item">
                    <div className="cart-drawer__item-img">
                      <img src={image} alt={merch.product?.title || merch.title} />
                    </div>
                    <div className="cart-drawer__item-info">
                      <h4>{merch.product?.title || 'Gugugaga Product'}</h4>
                      {isVariant && <p className="cart-drawer__variant">{merch.title}</p>}
                      <p className="cart-drawer__price">${merch.price.amount} {merch.price.currencyCode}</p>
                      
                      <div className="cart-drawer__quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.node.id, Math.max(0, item.node.quantity - 1))}
                          aria-label="Decrease quantity"
                          disabled={isLoading}
                        >
                          -
                        </button>
                        <span>{item.node.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.node.id, item.node.quantity + 1)}
                          aria-label="Increase quantity"
                          disabled={isLoading}
                        >
                          +
                        </button>
                        <button 
                          className="cart-drawer__remove"
                          onClick={() => updateQuantity(item.node.id, 0)}
                          disabled={isLoading}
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

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <span>${total.toFixed(2)} USD</span>
            </div>
            
            <a 
              href={cart?.checkoutUrl || '#'} 
              className={`cart-drawer__checkout ${isLoading ? 'loading' : ''}`}
              target={cart?.checkoutUrl ? '_blank' : '_self'}
              rel="noreferrer"
            >
              {isLoading ? 'Updating...' : 'Checkout securely'}
            </a>
          </div>
        )}
      </div>
    </>
  );
}
