import type { Metadata } from 'next';
import CartPageClient from '@/components/CartPageClient';

export const metadata: Metadata = {
  title: 'Your Cart & Checkout',
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartPageClient />;
}
