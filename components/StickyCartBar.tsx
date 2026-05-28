'use client';

import { useState, useEffect } from 'react';
import './StickyCartBar.css';

export default function StickyCartBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past 60% of viewport height
      setIsVisible(window.scrollY > window.innerHeight * 0.6);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddFeatured = () => {
    setCartCount((prev) => prev + 1);
    // Trigger a small bounce animation
    const bar = document.getElementById('sticky-cart-bar');
    if (bar) {
      bar.classList.add('sticky-cart--bounce');
      setTimeout(() => bar.classList.remove('sticky-cart--bounce'), 400);
    }
  };

  return (
    <div
      className={`sticky-cart ${isVisible ? 'sticky-cart--visible' : ''}`}
      id="sticky-cart-bar"
    >
      <div className="sticky-cart-inner">
        <div className="sticky-cart-info">
          <span className="sticky-cart-hot">🔥 HOT</span>
          <span className="sticky-cart-text">
            <strong>Gugugaga Plush Buddy</strong> — Most loved item!
          </span>
          <span className="sticky-cart-price">$39.99</span>
          <span className="sticky-cart-original">$59.99</span>
        </div>
        <div className="sticky-cart-actions">
          <button
            className="sticky-cart-btn"
            onClick={handleAddFeatured}
            id="sticky-add-to-cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Add to Cart
            {cartCount > 0 && (
              <span className="sticky-cart-badge">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
