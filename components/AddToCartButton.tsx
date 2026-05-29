'use client';

import { useState } from 'react';
import { useCart } from './CartContext';
import { useSound } from './SoundContext';
import './AddToCartButton.css';

interface AddToCartButtonProps {
  variantId: string;
  availableForSale?: boolean;
}

export default function AddToCartButton({ variantId, availableForSale = true }: AddToCartButtonProps) {
  const { addToCart, isLoading } = useCart();
  const { playClickSound, playHoverSound } = useSound();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (variantId && availableForSale) {
      playClickSound();
      addToCart(variantId, quantity);
    }
  };

  if (!availableForSale) {
    return <button className="add-to-cart-btn disabled" disabled>Out of Stock</button>;
  }

  return (
    <div className="add-to-cart-container">
      <div className="quantity-selector">
        <button 
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span>{quantity}</span>
        <button 
          onClick={() => setQuantity(quantity + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button 
        className={`add-to-cart-btn ${isLoading ? 'loading' : ''}`}
        onClick={handleAddToCart}
        onMouseEnter={playHoverSound}
        disabled={isLoading}
      >
        {isLoading ? 'Adding...' : 'Add to Cart'}
      </button>
    </div>
  );
}
