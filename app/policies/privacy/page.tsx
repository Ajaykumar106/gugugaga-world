import type { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Gugu Gaga World collects, uses, and protects your personal information when you shop for kawaii plushies, toys, and gifts.',
  alternates: {
    canonical: 'https://www.gugugagaworld.com/policies/privacy',
  },
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            This Privacy Policy describes how <strong>Gugu Gaga World</strong> (&ldquo;we&rdquo;,
            &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, and shares your personal
            information when you visit or make a purchase from{' '}
            <a href="https://www.gugugagaworld.com" className="text-[#00A896] underline">
              gugugagaworld.com
            </a>
            .
          </p>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              1. Personal Information We Collect
            </h2>
            <p>
              When you visit our store, we automatically collect certain device information
              including your browser type, IP address, time zone, and cookies to improve site
              performance and prevent fraud. When you place an order, we collect your name, billing
              and shipping addresses, email address, phone number, and payment confirmation details
              (processed securely through Shopify and our payment providers such as PayPal or
              Razorpay).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fulfill and ship your orders and provide tracking updates.</li>
              <li>Communicate with you regarding order support, returns, or inquiries.</li>
              <li>Screen orders for potential risk or fraud.</li>
              <li>Improve our product catalog, website speed, and shopping experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              3. Sharing Your Information
            </h2>
            <p>
              We do not sell your personal information. We only share data with trusted partners
              required to operate our store and fulfill orders, including Shopify (e-commerce and
              checkout backend), payment processors, shipping carriers, and analytics tools (such as
              Google Analytics and Google AdSense).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">
              4. Cookies &amp; Analytics
            </h2>
            <p>
              We use cookies to keep your cart active, remember currency preferences, and understand
              how visitors use our store. You can disable cookies in your browser settings at any
              time, though some features (like the shopping cart) may not work properly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">5. Your Rights</h2>
            <p>
              You have the right to access, correct, or request deletion of the personal
              information we hold about you. To exercise these rights, please reach out using the
              contact details below.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-elegant-charcoal mb-2">6. Contact Us</h2>
            <p>
              Questions about this Privacy Policy? Email us at{' '}
              <a
                href="mailto:gugugagaworld.support@gmail.com"
                className="text-[#00A896] font-semibold hover:underline"
              >
                gugugagaworld.support@gmail.com
              </a>{' '}
              or visit our{' '}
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
