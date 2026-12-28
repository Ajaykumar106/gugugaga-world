'use client';

import { useState, useEffect } from 'react';
import './StickyCartBar.css';

interface StickyCartBarProps {
  title: string;
  price: string;
  onAdd: () => void;
  isAdding: boolean;
}

export default function StickyCartBar({ title, price, onAdd, isAdding }: StickyCartBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past 60% of viewport height
      setIsVisible(window.scrollY > window.innerHeight * 0.6);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`sticky-cart ${isVisible ? 'sticky-cart--visible' : ''}`}
      id="sticky-cart-bar"
    >
      <div className="sticky-cart-inner">
        <div className="sticky-cart-info">
          <span className="sticky-cart-text">
            <strong>{title}</strong>
          </span>
          <span className="sticky-cart-price">{price}</span>
        </div>
        <div className="sticky-cart-actions">
          <button
            className={`sticky-cart-btn font-bubble ${isAdding ? 'loading' : ''}`}
            onClick={onAdd}
            disabled={isAdding}
            id="sticky-add-to-cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {isAdding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
