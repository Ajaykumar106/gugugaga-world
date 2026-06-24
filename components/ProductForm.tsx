'use client';

import { useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { useSound } from './SoundContext';
import { formatPrice } from '../lib/shopify';
import StickyCartBar from './StickyCartBar';
import './ProductForm.css';

// Fake viewer counter for FOMO/urgency
function useViewerCount() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    // Generate an initial random count between 15-45
    const initial = Math.floor(Math.random() * 30) + 15;
    setCount(initial);
    // Fluctuate slightly every 8 seconds
    const interval = setInterval(() => {
      setCount((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(8, Math.min(50, prev + delta));
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);
  return count;
}

interface Variant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: {
    amount: string;
    currencyCode: string;
  };
}

interface ProductFormProps {
  variants: Variant[];
}

export default function ProductForm({ variants }: ProductFormProps) {
  const { addItem, loading: isAdding } = useCart();
  const { playClickSound, playHoverSound } = useSound();
  const viewerCount = useViewerCount();
  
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
      <div className="product-form__price-wrap">
        <p className="product-page__price" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--ice-blue)' }}>
          {selectedVariant && selectedVariant.price ? formatPrice(selectedVariant.price.amount, selectedVariant.price.currencyCode) : ''}
        </p>
      </div>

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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span className="in-stock">
              <span className="dot pulse"></span>
              In Stock and ready to ship
            </span>
            <span style={{ color: '#ff6b6b', fontSize: '0.9rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
              🔥 High demand - Only a few left in stock!
            </span>
            {viewerCount > 0 && (
              <span style={{ color: '#666', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                👀 <strong>{viewerCount} people</strong> are viewing this right now
              </span>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-2 p-4 bg-red-50 rounded-xl border border-red-100">
            <span className="font-bold text-red-600 text-lg uppercase flex items-center gap-2">
              <span className="material-symbols-outlined">error</span>
              NOT AVAILABLE
            </span>
            <p className="text-sm text-red-500">This item is currently sold out. Check below for similar products you might love!</p>
          </div>
        )}
      </div>

      {/* Quantity & Add to Cart */}
      <div className="product-form__actions">
        <div className="product-form__quantity">
          <button 
            type="button"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            aria-label="Decrease quantity"
            disabled={!selectedVariant.availableForSale}
          >
            -
          </button>
          <span>{quantity}</span>
          <button 
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            aria-label="Increase quantity"
            disabled={!selectedVariant.availableForSale}
          >
            +
          </button>
        </div>

        {selectedVariant.availableForSale ? (
          <button 
            className={`product-form__add-btn ${isAdding ? 'loading' : ''}`}
            onClick={handleAddToCart}
            onMouseEnter={playHoverSound}
            disabled={isAdding}
          >
            {isAdding ? 'Adding...' : 'Add to Cart'}
          </button>
        ) : (
          <button 
            className="w-full bg-digital-lavender text-white rounded-full py-4 font-bold text-lg hover:bg-[#008f80] transition-colors shadow-md"
            onClick={() => {
              const relatedSection = document.getElementById('related-products');
              if (relatedSection) {
                relatedSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            CHECK SIMILAR PRODUCTS 👇
          </button>
        )}
      </div>

      <StickyCartBar 
        title={selectedVariant.title !== 'Default Title' ? `${variants[0].title} - ${selectedVariant.title}` : selectedVariant.title}
        price={selectedVariant.price ? formatPrice(selectedVariant.price.amount, selectedVariant.price.currencyCode) : ''}
        onAdd={handleAddToCart}
        isAdding={isAdding || !selectedVariant.availableForSale}
      />
    </div>
  );
}
