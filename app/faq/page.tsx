import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions — Shipping, Returns & Plush Care',
  description:
    'Answers about Gugu Gaga World 7–15 business day tracked worldwide shipping, 30-day return & replacement policy, plushie care, and order tracking.',
  alternates: {
    canonical: 'https://www.gugugagaworld.com/faq',
  },
};

const FAQS = [
  {
    question: 'How long does shipping take?',
    answer:
      'Orders are verified, quality-checked, and packed within 1–3 business days (excluding weekends and holidays). Once dispatched, Standard Worldwide Tracked Shipping takes 7–15 business days depending on your destination and local customs clearance.',
  },
  {
    question: 'How much does worldwide shipping cost?',
    answer:
      'We ship to over 230 regions worldwide with live parcel tracking! Standard Worldwide Tracked Shipping is a flat $5.99 on orders under $50, and completely FREE on orders of $50 or more.',
  },
  {
    question: 'What is your return and refund policy?',
    answer:
      'You have 30 days from delivery to request a return, replacement, or refund. Unused, unwashed items in original condition with packaging/tags are eligible for return. If an item arrives damaged, defective, or incorrect, email gugugagaworld.support@gmail.com within 30 days of delivery with your order number and clear photo/video proof for a free replacement or full refund. Approved refunds are credited back to your original payment method within 5–7 business days.',
  },
  {
    question: 'How do I get the 10% first-order discount code?',
    answer:
      'Subscribe to our official email newsletter at the bottom of the site! First-time subscribers receive a single-use 10% welcome discount code valid once on their very first order at checkout.',
  },
  {
    question: 'How do I wash and care for my Gugu Gaga plushie?',
    answer:
      'For everyday freshness, gently spot-clean your Gugu Gaga plushie with lukewarm water, a drop of mild detergent, and a soft microfiber cloth, then air-dry completely out of direct heat. Avoid harsh bleach, hot water, or high-heat tumble dryers so the plush fibers stay cloud-soft.',
  },
  {
    question: 'How can I track my order?',
    answer:
      'As soon as your parcel ships, we email you a tracking number. You can enter that tracking number anytime on our Track Order page to view real-time carrier checkpoints all the way to your doorstep.',
  },
];

export default function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ProductNav />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="text-center mb-14">
          <h1 className="font-chibi text-4xl md:text-5xl text-elegant-charcoal mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-elegant-charcoal/70 max-w-2xl mx-auto">
            Transparent shipping timelines, real 30-day return terms, and care tips for your Gugu Gaga companions.
          </p>
        </div>

        <div className="space-y-5">
          {FAQS.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-stone-100 cursor-pointer [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between font-bubble text-lg md:text-xl text-elegant-charcoal outline-none">
                {faq.question}
                <span className="ml-4 flex-shrink-0 transition duration-300 group-open:-rotate-180">
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-stone-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-elegant-charcoal/80 leading-relaxed pl-3 border-l-2 border-[#00A896]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-16 text-center bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100">
          <h2 className="font-chibi text-2xl md:text-3xl text-elegant-charcoal mb-3">
            Still Have Questions?
          </h2>
          <p className="text-elegant-charcoal/70 mb-7">
            Read our full{' '}
            <Link href="/policies/shipping" className="text-[#00A896] font-semibold hover:underline">
              Shipping Policy
            </Link>{' '}
            and{' '}
            <Link href="/policies/refunds" className="text-[#00A896] font-semibold hover:underline">
              Return &amp; Refund Policy
            </Link>
            , or message our team anytime.
          </p>
          <Link
            href="/contact"
            className="font-bubble inline-block bg-elegant-charcoal text-white px-8 py-4 rounded-full text-xs md:text-sm uppercase tracking-widest hover:bg-[#00A896] transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </main>

      <ProductFooter />
    </div>
  );
}
