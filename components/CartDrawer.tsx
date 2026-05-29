'use client';

import { useCart } from './CartContext';
import { formatPrice } from '../lib/shopify';
import './CartDrawer.css';

export default function CartDrawer() {
  const { lines, totalAmount, isOpen, closeCart, loading, updateItem, removeItem, goToCheckout, itemCount } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="cart-backdrop" onClick={closeCart} />

      {/* Drawer */}
      <div className={`cart-drawer cart-drawer--open`}>
        <div className="cart-drawer__header">
          <h2>Your Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}</h2>
          <button className="cart-drawer__close" onClick={closeCart} aria-label="Close cart">✕</button>
        </div>

        <div className="cart-drawer__body">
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
                const lineTotal = formatPrice(
                  parseFloat(price.amount) * quantity,
                  price.currencyCode
                );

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
          <div className="cart-drawer__footer">
            <div className="cart-drawer__subtotal">
              <span>Total</span>
              <strong>{formatPrice(totalAmount.amount, totalAmount.currencyCode)}</strong>
            </div>
            <button
              className="cart-drawer__checkout"
              onClick={goToCheckout}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Checkout →'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
