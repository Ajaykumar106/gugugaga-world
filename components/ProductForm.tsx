'use client';

import { useState } from 'react';
import { useCart } from './CartContext';
import { useSound } from './SoundContext';
import './ProductForm.css';

interface Variant {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number;
}

interface ProductFormProps {
  variants: Variant[];
  totalInventory?: number;
}

export default function ProductForm({ variants, totalInventory }: ProductFormProps) {
  const { addItem, loading: isAdding } = useCart();
  const { playClickSound, playHoverSound } = useSound();
  
  // Default to first variant
  const [selectedVariant, setSelectedVariant] = useState<Variant>(variants[0]);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (selectedVariant && selectedVariant.availableForSale) {
      playClickSound();
      addItem(selectedVariant.id, quantity);
    }
  };

  const hasMultipleVariants = variants.length > 1 || (variants.length === 1 && variants[0].title !== 'Default Title');

  return (
    <div className="product-form">
      {/* Variant Selector */}
      {hasMultipleVariants && (
        <div className="product-form__variants">
          <h4 className="product-form__section-title">Select Size / Variant</h4>
          <div className="product-form__variant-grid">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className={`product-form__variant-btn ${selectedVariant.id === variant.id ? 'active' : ''} ${!variant.availableForSale ? 'out-of-stock' : ''}`}
                onClick={() => {
                  if (variant.availableForSale) {
                    playHoverSound();
                    setSelectedVariant(variant);
                  }
                }}
                disabled={!variant.availableForSale}
              >
                {variant.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Inventory Status */}
      <div className="product-form__inventory">
        {selectedVariant.availableForSale ? (
          <span className="in-stock">
            <span className="dot pulse"></span>
            In Stock {totalInventory ? `(${totalInventory} available)` : 'and ready to ship'}
          </span>
        ) : (
          <span className="out-of-stock-text">Currently out of stock</span>
        )}
      </div>

      {/* Quantity & Add to Cart */}
      <div className="product-form__actions">
        <div className="product-form__quantity">
          <button 
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span>{quantity}</span>
          <button 
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button 
          className={`product-form__add-btn ${isAdding ? 'loading' : ''}`}
          onClick={handleAddToCart}
          onMouseEnter={playHoverSound}
          disabled={isAdding || !selectedVariant.availableForSale}
        >
          {isAdding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
