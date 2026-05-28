'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { createCart, addToCart as shopifyAddToCart, ShopifyCart } from '../lib/shopify';

interface CartContextType {
  cart: ShopifyCart | null;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (variantId: string, quantity: number) => Promise<void>;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType>({
  cart: null,
  isCartOpen: false,
  openCart: () => {},
  closeCart: () => {},
  addToCart: async () => {},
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
      if (!storedCartId) {
        try {
          const newCart = await createCart();
          localStorage.setItem('shopify_cart_id', newCart.id);
          setCart(newCart);
        } catch (e) {
          console.warn('Could not create cart (Shopify credentials missing)');
        }
      } else {
        // Here we would fetch existing cart by ID if we had the query implemented
        // For now, assume it's created or we are using mock mode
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
      console.warn('Could not add to cart - fallback mock action');
      // Mock logic for demo without credentials
      setCart((prev: ShopifyCart | null) => ({
        ...prev,
        id: prev?.id || 'mock-id',
        checkoutUrl: prev?.checkoutUrl || '#',
        lines: {
          edges: [
            ...(prev?.lines?.edges || []),
            { node: { id: variantId, quantity, merchandise: { id: variantId, title: 'Item', price: { amount: '39.99', currencyCode: 'USD' } } } }
          ]
        }
      }));
    } finally {
      setIsLoading(false);
    }
  }, [openCart]);

  return (
    <CartContext.Provider value={{ cart, isCartOpen, openCart, closeCart, addToCart, isLoading }}>
      {children}
    </CartContext.Provider>
  );
}
