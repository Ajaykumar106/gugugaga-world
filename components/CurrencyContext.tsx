'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'INR' | 'IDR' | 'BRL';

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amount: number, sourceCurrencyCode?: string) => string;
}

const EXCHANGE_RATES: Record<CurrencyCode, { rate: number; symbol: string; locale: string }> = {
  USD: { rate: 1, symbol: '$', locale: 'en-US' },
  EUR: { rate: 0.92, symbol: '€', locale: 'de-DE' },
  GBP: { rate: 0.79, symbol: '£', locale: 'en-GB' },
  CAD: { rate: 1.36, symbol: 'CA$', locale: 'en-CA' },
  AUD: { rate: 1.53, symbol: 'A$', locale: 'en-AU' },
  INR: { rate: 84.0, symbol: '₹', locale: 'en-IN' },
  IDR: { rate: 16200.0, symbol: 'Rp', locale: 'id-ID' },
  BRL: { rate: 5.15, symbol: 'R$', locale: 'pt-BR' },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      try {
        const stored = localStorage.getItem('gugugaga_currency') as CurrencyCode;
        if (stored && EXCHANGE_RATES[stored]) {
          setCurrencyState(stored);
        }
      } catch {
        console.warn('Currency load failed');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    localStorage.setItem('gugugaga_currency', code);
  };

  const formatPrice = (amount: number, sourceCurrencyCode = 'USD') => {
    const safeAmount = Number.isFinite(amount) ? amount : 0;
    const normalizedSource = (sourceCurrencyCode || 'USD').toUpperCase() as CurrencyCode;
    const sourceRate = EXCHANGE_RATES[normalizedSource]?.rate ?? 1;
    const amountInUsd = safeAmount / sourceRate;

    // During SSR, render in USD to avoid hydration mismatch, then flip to chosen currency on mount
    const targetCode = mounted ? currency : 'USD';
    const { rate, locale } = EXCHANGE_RATES[targetCode];
    const converted = targetCode === normalizedSource ? safeAmount : amountInUsd * rate;

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: targetCode,
      minimumFractionDigits: targetCode === 'INR' || targetCode === 'IDR' ? 0 : 2,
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
