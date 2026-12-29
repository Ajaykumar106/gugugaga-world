import type { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description:
    'Check Gugu Gaga World processing times, worldwide delivery estimates, and order tracking details.',
  alternates: {
    canonical: 'https://www.gugugagaworld.com/policies/shipping',
  },
};

export default function ShippingPolicyPage() {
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
          Shipping Policy
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            Thank you for shopping at <strong>Gugu Gaga World</strong>. We ship our plushies,
            toys, and collectibles worldwide with full tracking so you always know where your
            order is.
          </p>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              1. Processing Time
            </h2>
            <p>
              Orders are verified, packed, and processed within{' '}
              <strong>1 to 3 business days</strong> (excluding weekends and holidays) after order
              confirmation. You will receive an email notification once your package ships.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              2. Estimated Delivery Times &amp; Rates
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Standard Worldwide Tracked Shipping:</strong> 7 to 15 business days from
                dispatch, depending on destination and customs clearance.
              </li>
              <li>
                <strong>Shipping Rates:</strong> Flat <strong>$5.99 USD</strong> worldwide on
                orders under $50, and <strong>FREE Worldwide Shipping</strong> on orders of $50 or
                more.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">3. Order Tracking</h2>
            <p>
              As soon as your order ships, you will receive a tracking number by email. Please
              allow up to 48 hours for tracking scans to appear. You can also check your status on
              our{' '}
              <Link href="/track-order" className="text-[#00A896] font-semibold hover:underline">
                Track Order page
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              4. Customs, Duties &amp; Delays
            </h2>
            <p>
              International orders may occasionally be subject to local import duties or customs
              inspection delays outside our control. If your tracking has not updated or your
              package has not arrived within 20 business days of dispatch, please contact us so we
              can investigate.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">5. Need Help?</h2>
            <p>
              Reach our support team anytime at{' '}
              <a
                href="mailto:gugugagaworld.support@gmail.com"
                className="text-[#00A896] font-semibold hover:underline"
              >
                gugugagaworld.support@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <ProductFooter />
    </div>
  );
}
