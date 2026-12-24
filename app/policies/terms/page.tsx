import type { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Review the Terms of Service governing purchases and use of the Gugu Gaga World online store.',
  alternates: {
    canonical: 'https://www.gugugagaworld.com/policies/terms',
  },
};

export default function TermsOfServicePage() {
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
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            Welcome to <strong>Gugu Gaga World</strong>. By accessing our website or placing an
            order through our store (powered by Shopify checkout), you agree to the following Terms
            of Service.
          </p>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">1. Store Usage</h2>
            <p>
              By using this site, you confirm that you are at least the age of majority in your
              jurisdiction or have permission from a parent or guardian. You agree not to use our
              products or services for any unlawful purpose.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              2. Products, Availability &amp; Pricing
            </h2>
            <p>
              We make every effort to display product colors, dimensions, and pricing accurately.
              Prices and availability may change without prior notice. If a pricing error occurs on
              an order, we will contact you before fulfilling or canceling the order.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              3. Orders &amp; Billing
            </h2>
            <p>
              All orders are processed securely through Shopify checkout. You agree to provide
              accurate, complete shipping and contact information so your order can be delivered
              without delays. We reserve the right to cancel suspected fraudulent orders.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              4. Returns &amp; Shipping
            </h2>
            <p>
              Please review our{' '}
              <Link
                href="/policies/shipping"
                className="text-[#00A896] font-semibold hover:underline"
              >
                Shipping Policy
              </Link>{' '}
              and{' '}
              <Link
                href="/policies/refunds"
                className="text-[#00A896] font-semibold hover:underline"
              >
                Return &amp; Refund Policy
              </Link>{' '}
              before placing an order.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              5. Limitation of Liability
            </h2>
            <p>
              To the extent permitted by applicable law, Gugu Gaga World shall not be liable for
              indirect, incidental, or consequential damages arising from your use of the website
              or products purchased through it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">6. Contact Us</h2>
            <p>
              For questions about these Terms, contact{' '}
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
