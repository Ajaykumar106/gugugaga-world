'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import './SalesToast.css';

interface ToastData {
  name: string;
  location: string;
  product: string;
  image: string;
  timeAgo: string;
}

const TOAST_DATA: ToastData[] = [
  { name: 'Sarah M.', location: 'New York, USA', product: 'Gugugaga Plush Buddy', image: '/products/plush.png', timeAgo: '2 min ago' },
  { name: 'Yuki T.', location: 'Tokyo, Japan', product: 'Arctic Explorer Hoodie', image: '/products/hoodie.png', timeAgo: '5 min ago' },
  { name: 'Emma L.', location: 'London, UK', product: 'Emoji Sticker Pack', image: '/products/stickers.png', timeAgo: '8 min ago' },
  { name: 'Lucas R.', location: 'São Paulo, Brazil', product: 'Collector Figure Set', image: '/products/figure.png', timeAgo: '12 min ago' },
  { name: 'Sophie K.', location: 'Berlin, Germany', product: 'Aurora Dreams Poster', image: '/products/poster.png', timeAgo: '15 min ago' },
  { name: 'Min-Jun P.', location: 'Seoul, Korea', product: 'Gugugaga Plush Buddy', image: '/products/plush.png', timeAgo: '18 min ago' },
  { name: 'Aria N.', location: 'Melbourne, Australia', product: 'Digital Gugugaga NFT', image: '/products/digital.png', timeAgo: '22 min ago' },
  { name: 'Marco V.', location: 'Milan, Italy', product: 'Arctic Explorer Hoodie', image: '/products/hoodie.png', timeAgo: '25 min ago' },
];

export default function SalesToast() {
  const [currentToast, setCurrentToast] = useState<ToastData | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    // Show first toast after 8 seconds
    const initialDelay = setTimeout(() => {
      showNextToast();
    }, 8000);

    return () => clearTimeout(initialDelay);
  }, []);

  useEffect(() => {
    if (!currentToast) return;

    // Hide after 5 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    // Show next toast after 18-30 seconds
    const nextTimer = setTimeout(() => {
      showNextToast();
    }, 18000 + Math.random() * 12000);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextTimer);
    };
  }, [currentToast]);

  const showNextToast = () => {
    const toast = TOAST_DATA[indexRef.current % TOAST_DATA.length];
    indexRef.current++;
    setCurrentToast(toast);
    setIsVisible(true);
  };

  const handleDismiss = () => {
    setIsVisible(false);
  };

  if (!currentToast) return null;

  return (
    <div
      className={`sales-toast ${isVisible ? 'sales-toast--visible' : ''}`}
      onClick={handleDismiss}
      role="status"
      aria-live="polite"
      id="sales-toast"
    >
      <div className="sales-toast-image">
        <Image
          src={currentToast.image}
          alt={currentToast.product}
          width={50}
          height={50}
          style={{ objectFit: 'cover', borderRadius: '10px' }}
        />
      </div>
      <div className="sales-toast-content">
        <p className="sales-toast-title">
          <strong>{currentToast.name}</strong> just purchased
        </p>
        <p className="sales-toast-product">{currentToast.product}</p>
        <p className="sales-toast-meta">
          <span className="sales-toast-location">📍 {currentToast.location}</span>
          <span className="sales-toast-time">{currentToast.timeAgo}</span>
        </p>
      </div>
      <div className="sales-toast-verified">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M9 12l2 2 4-4" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="10" stroke="#4ade80" strokeWidth="2"/>
        </svg>
      </div>
    </div>
  );
}
