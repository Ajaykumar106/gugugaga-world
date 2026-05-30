'use client';

import { useState, useEffect, useCallback } from 'react';
import './PromoBar.css';

import Link from 'next/link';

const PROMO_MESSAGES = [
  { icon: '🌍', text: 'FREE WORLDWIDE SHIPPING ON ALL ORDERS', highlight: 'FREE WORLDWIDE SHIPPING' },
];

export default function PromoBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  // Rotate messages every 5 seconds (only if there are multiple messages)
  useEffect(() => {
    if (PROMO_MESSAGES.length <= 1) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % PROMO_MESSAGES.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
  }, []);

  if (!isVisible) return null;

  const message = PROMO_MESSAGES[currentIndex];

  return (
    <div className="promo-bar" id="promo-bar">
      <div className="promo-bar-shimmer" />
      <div className={`promo-bar-content ${isAnimating ? 'promo-bar-content--exit' : ''}`}>
        <span className="promo-bar-icon">{message.icon}</span>
        <span className="promo-bar-text">
          {message.text.split(message.highlight).map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <strong className="promo-bar-highlight">{message.highlight}</strong>
              )}
            </span>
          ))}
        </span>
        <Link href="/#collection" className="promo-bar-cta" onClick={handleDismiss}>Shop Now →</Link>
      </div>
      <button
        className="promo-bar-close"
        onClick={handleDismiss}
        aria-label="Close promotion"
      >
        ✕
      </button>
    </div>
  );
}
