'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { createCart, getCart, addToCart as shopifyAddToCart, updateCartLines as shopifyUpdateCartLines, ShopifyCart } from '../lib/shopify';

interface CartContextType {
  cart: ShopifyCart | null;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (variantId: string, quantity: number) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType>({
  cart: null,
  isCartOpen: false,
  openCart: () => {},
  closeCart: () => {},
  addToCart: async () => {},
  updateQuantity: async () => {},
  isLoading: false,
});

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize cart from local storage or create new one
  useEffect(() => {
    async function initCart() {
      const storedCartId = localStorage.getItem('shopify_cart_id');
      if (storedCartId) {
        try {
          const existingCart = await getCart(storedCartId);
          if (existingCart) {
            setCart(existingCart);
            return;
          }
        } catch (e) {
          console.warn('Failed to fetch existing cart, creating a new one.');
        }
      }
      
      try {
        const newCart = await createCart();
        localStorage.setItem('shopify_cart_id', newCart.id);
        setCart(newCart);
      } catch (e) {
        console.error('Could not create cart. Ensure Shopify credentials are set in Vercel environment variables.');
      }
    }
    initCart();
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(async (variantId: string, quantity: number) => {
    setIsLoading(true);
    openCart(); // UX: Open drawer immediately to show loading state
    
    try {
      const cartId = localStorage.getItem('shopify_cart_id');
      if (cartId) {
        const updatedCart = await shopifyAddToCart(cartId, [{ merchandiseId: variantId, quantity }]);
        setCart(updatedCart);
      }
    } catch (e) {
      console.error('Could not add to cart. Ensure Shopify credentials are valid.', e);
    } finally {
      setIsLoading(false);
    }
  }, [openCart]);

  const updateQuantity = useCallback(async (lineId: string, quantity: number) => {
    setIsLoading(true);
    try {
      const cartId = localStorage.getItem('shopify_cart_id');
      if (cartId) {
        const updatedCart = await shopifyUpdateCartLines(cartId, [{ id: lineId, quantity }]);
        setCart(updatedCart);
      }
    } catch (e) {
      console.error('Could not update cart.', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <CartContext.Provider value={{ cart, isCartOpen, openCart, closeCart, addToCart, updateQuantity, isLoading }}>
      {children}
    </CartContext.Provider>
  );
}
