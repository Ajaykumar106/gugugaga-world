'use server';

import { getProducts } from '@/lib/shopify';

export async function fetchAllProducts() {
  try {
    const products = await getProducts(250);
    return { success: true, products };
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return { success: false, products: [] };
  }
}
