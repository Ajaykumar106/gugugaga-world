'use server';

import {
  isShopifyConfigured,
  createCart as shopifyCreateCart,
  getCart as shopifyGetCart,
  addToCart as shopifyAddToCart,
  updateCartLine as shopifyUpdateCartLine,
  removeCartLine as shopifyRemoveCartLine,
  getCreatorSupportVariant,
} from '@/lib/shopify';

export async function isShopifyEnabled(): Promise<boolean> {
  return isShopifyConfigured();
}

export async function getCreatorSupportVariantAction() {
  return getCreatorSupportVariant();
}

export async function createCartAction(variantId?: string, quantity = 1) {
  return shopifyCreateCart(variantId, quantity);
}

export async function getCartAction(cartId: string) {
  return shopifyGetCart(cartId);
}

export async function addToCartAction(cartId: string, variantId: string, quantity = 1) {
  return shopifyAddToCart(cartId, variantId, quantity);
}

export async function updateCartLineAction(cartId: string, lineId: string, quantity: number) {
  return shopifyUpdateCartLine(cartId, lineId, quantity);
}

export async function removeCartLineAction(cartId: string, lineId: string) {
  return shopifyRemoveCartLine(cartId, lineId);
}
