"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const CITIES = ['New York', 'London', 'Los Angeles', 'Toronto', 'Sydney', 'Chicago', 'Miami', 'Vancouver', 'Melbourne', 'Dubai', 'Paris', 'Berlin'];
const NAMES = ['Sarah M.', 'Jessica T.', 'Michael B.', 'Emily R.', 'David K.', 'Amanda J.', 'Chris P.', 'Ashley W.', 'John D.', 'Olivia H.'];
const PRODUCTS = [
  { name: 'Classic Emperor Penguin Plushie', image: '/images/penguin_premium_plush_hero.png' },
  { name: 'Baby Penguin Kawaii Keychain', image: '/images/penguin_keychain_hero.png' },
  { name: 'Cozy Gugu Gaga Penguin Hoodie', image: '/images/penguin_apparel_hero.png' },
  { name: 'Giant Cuddly Penguin Toy', image: '/images/penguin_premium_plush_hero.png' }
];

const getRandomElement = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];
const getRandomTime = () => Math.floor(Math.random() * 59) + 1; // 1 to 59 minutes

export default function SalesPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState({ name: '', city: '', product: PRODUCTS[0], time: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const showPopup = () => {
      setData({
        name: getRandomElement(NAMES),
        city: getRandomElement(CITIES),
        product: getRandomElement(PRODUCTS),
        time: getRandomTime()
      });
      setIsVisible(true);
      
      // Hide after 5 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 5000);
    };

    // Initial popup after 10 seconds
    const initialTimer = setTimeout(showPopup, 10000);
    
    // Then every 35-45 seconds
    const interval = setInterval(() => {
      if (!isVisible) {
        setTimeout(showPopup, Math.random() * 10000 + 35000);
      }
    }, 45000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isVisible]);

  if (!isMounted) return null;

  return (
    <div 
      className={`fixed bottom-4 left-4 z-[100] bg-white rounded-xl shadow-2xl border border-gray-100 p-3 flex gap-4 items-center max-w-[320px] transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}
    >
      <div className="relative w-14 h-14 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100">
        <Image src={data.product.image} alt={data.product.name} fill className="object-cover" sizes="56px" />
      </div>
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1.5">
          <p className="text-xs text-gray-500 font-medium">Someone in <span className="font-bold text-gray-700">{data.city}</span></p>
        </div>
        <p className="text-xs font-bold text-elegant-charcoal leading-tight line-clamp-2">Purchased a {data.product.name}</p>
        <div className="flex items-center gap-1 mt-1">
          <span className="material-symbols-outlined text-[10px] text-green-500">check_circle</span>
          <p className="text-[10px] text-gray-400">{data.time} minutes ago • Verified</p>
        </div>
      </div>
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <span className="material-symbols-outlined text-sm">close</span>
      </button>
    </div>
  );
}
