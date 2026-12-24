import type { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'Return & Refund Policy',
  description:
    'Read the Gugu Gaga World 30-day return, replacement, and refund policy for kawaii plushies, toys, and collectibles.',
  alternates: {
    canonical: 'https://www.gugugagaworld.com/policies/refunds',
  },
};

export default function RefundsPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-elegant-charcoal">
      <ProductNav />
      <main className="flex-grow max-w-3xl mx-auto px-4 md:px-margin-desktop py-12 md:py-20 w-full">
        <Link
          href="/"
          className="text-sm font-bold text-[#00A896] mb-6 inline-block hover:underline"
        >
          &larr; Back to Home
        </Link>
        <h1 className="font-display-lg text-3xl md:text-5xl font-black uppercase tracking-wide mb-3">
          Return &amp; Refund Policy
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            At <strong>Gugu Gaga World</strong>, we stand behind the quality of our toys and
            collectibles. You have <strong>30 days from delivery</strong> to request a return,
            replacement, or refund for eligible orders.
          </p>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              1. Eligible Returns
            </h2>
            <p>
              To be eligible for a return, items must be unused, unwashed, in the same condition you
              received them, and in their original packaging with tags attached.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              2. Damaged, Defective, or Incorrect Items
            </h2>
            <p>
              If your order arrives damaged, defective, or incorrect, please contact us within 30
              days of delivery with your order number and clear photo or video proof showing the
              item and shipping label. We will arrange a free replacement or a full refund right
              away.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              3. Refund Processing
            </h2>
            <p>
              Once your return request is approved (and the item is received and inspected where
              applicable), we will notify you by email. Approved refunds are issued to your
              original payment method (card, PayPal, or Razorpay/UPI) within{' '}
              <strong>5 to 7 business days</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              4. Order Cancellations
            </h2>
            <p>
              If you need to cancel or edit an order, email us as soon as possible before it is
              dispatched. Once an order has shipped, it must go through our standard return process.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              5. How to Start a Return
            </h2>
            <p>
              Email{' '}
              <a
                href="mailto:gugugagaworld.support@gmail.com"
                className="text-[#00A896] font-semibold hover:underline"
              >
                gugugagaworld.support@gmail.com
              </a>{' '}
              with your order number and reason for return, or visit our{' '}
              <Link href="/contact" className="text-[#00A896] font-semibold hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <ProductFooter />
    </div>
  );
}
