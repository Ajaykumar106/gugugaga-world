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

interface SalesToastProps {
  products: any[];
}

const LOCATIONS = [
  'New York, USA', 'Tokyo, Japan', 'London, UK', 'São Paulo, Brazil', 
  'Berlin, Germany', 'Seoul, Korea', 'Melbourne, Australia', 'Milan, Italy'
];
const NAMES = ['Sarah M.', 'Yuki T.', 'Emma L.', 'Lucas R.', 'Sophie K.', 'Min-Jun P.', 'Aria N.', 'Marco V.'];

export default function SalesToast({ products = [] }: SalesToastProps) {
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
    const defaultProducts = [
      { title: "The OG Penguin", images: [{ url: "/products/plush.png" }] },
      { title: "Digital Lavender Hoodie", images: [{ url: "/images/texture.png" }] },
      { title: "Sleepy Pipsy Keychain", images: [{ url: "/images/lifestyle.png" }] },
    ];
    
    const productList = products.length > 0 ? products : defaultProducts;
    
    // Pick a random product
    const randomProduct = productList[Math.floor(Math.random() * productList.length)];
    const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
    const randomLoc = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
    const randomTime = Math.floor(Math.random() * 58) + 2; // 2 to 60 mins
    
    const toast: ToastData = {
      name: randomName,
      location: randomLoc,
      product: randomProduct.title,
      image: randomProduct.images?.[0]?.url || '/products/plush.png',
      timeAgo: `${randomTime} min ago`
    };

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
