'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'INR';

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountInUsd: number) => string;
}

const EXCHANGE_RATES: Record<CurrencyCode, { rate: number; symbol: string; locale: string }> = {
  USD: { rate: 1, symbol: '$', locale: 'en-US' },
  EUR: { rate: 0.92, symbol: '€', locale: 'de-DE' },
  GBP: { rate: 0.79, symbol: '£', locale: 'en-GB' },
  CAD: { rate: 1.36, symbol: 'CA$', locale: 'en-CA' },
  AUD: { rate: 1.53, symbol: 'A$', locale: 'en-AU' },
  INR: { rate: 83.12, symbol: '₹', locale: 'en-IN' },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Auto-detect currency based on timezone/locale (basic heuristic for demo)
    try {
      const stored = localStorage.getItem('gugugaga_currency') as CurrencyCode;
      if (stored && EXCHANGE_RATES[stored]) {
        setCurrencyState(stored);
        return;
      }
      
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz.includes('Europe/London')) setCurrencyState('GBP');
      else if (tz.includes('Europe')) setCurrencyState('EUR');
      else if (tz.includes('Asia/Calcutta') || tz.includes('Asia/Kolkata')) setCurrencyState('INR');
      else if (tz.includes('Australia')) setCurrencyState('AUD');
      else if (tz.includes('Canada')) setCurrencyState('CAD');
    } catch (e) {
      console.warn('Currency auto-detect failed');
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    localStorage.setItem('gugugaga_currency', code);
  };

  const formatPrice = (amountInUsd: number) => {
    // During SSR, always return USD to avoid hydration mismatch, then flip on mount
    const code = mounted ? currency : 'USD';
    const { rate, locale } = EXCHANGE_RATES[code];
    const converted = amountInUsd * rate;
    
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: code === 'INR' ? 0 : 2,
    }).format(converted);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
