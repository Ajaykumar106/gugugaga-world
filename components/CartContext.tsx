// components/CartContext.tsx
'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  createCart,
  addToCart,
  updateCartLine,
  removeCartLine,
} from '../lib/shopify';

interface CartContextType {
  cart: any;
  lines: any[];
  totalAmount: { amount: string; currencyCode: string };
  checkoutUrl: string | null;
  isOpen: boolean;
  loading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  goToCheckout: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any>(null); // Shopify cart object
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('shopify_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error parsing saved cart:', e);
      }
    }
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    if (cart) {
      localStorage.setItem('shopify_cart', JSON.stringify(cart));
    }
  }, [cart]);

  const lines = cart?.lines?.edges?.map((e: any) => e.node) ?? [];
  const totalAmount = cart?.cost?.totalAmount ?? { amount: '0', currencyCode: 'USD' };
  const checkoutUrl = cart?.checkoutUrl ?? null;

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      setLoading(true);
      openCart(); // show drawer instantly
      try {
        if (!cart) {
          const newCart = await createCart(variantId, quantity);
          setCart(newCart);
        } else {
          const updated = await addToCart(cart.id, variantId, quantity);
          setCart(updated);
        }
      } catch (e) {
        console.error('addItem error:', e);
      } finally {
        setLoading(false);
      }
    },
    [cart]
  );

  const updateItem = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return;
      setLoading(true);
      try {
        const updated = await updateCartLine(cart.id, lineId, quantity);
        setCart(updated);
      } catch (e) {
        console.error('updateItem error:', e);
      } finally {
        setLoading(false);
      }
    },
    [cart]
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart) return;
      setLoading(true);
      try {
        const updated = await removeCartLine(cart.id, lineId);
        setCart(updated);
      } catch (e) {
        console.error('removeItem error:', e);
      } finally {
        setLoading(false);
      }
    },
    [cart]
  );

  const goToCheckout = () => {
    if (checkoutUrl) window.location.href = checkoutUrl;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        lines,
        totalAmount,
        checkoutUrl,
        isOpen,
        loading,
        openCart,
        closeCart,
        addItem,
        updateItem,
        removeItem,
        goToCheckout,
        itemCount: lines.reduce((sum: number, l: any) => sum + l.quantity, 0),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
