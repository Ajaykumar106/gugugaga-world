import React from 'react';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata = {
  title: "Frequently Asked Questions | Gugu Gaga World",
  description: "Got questions? We have answers. Learn more about shipping, returns, and our premium plushies.",
};

const FAQS = [
  {
    question: "How long does shipping take?",
    answer: "We process orders within 1-3 business days. Standard worldwide tracked shipping typically takes 7-15 business days from dispatch depending on your location and customs clearance."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes! We ship our kawaii plushies, toys, and collectibles worldwide with full tracking. Delivery typically takes 7-15 business days after dispatch."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day cuddle guarantee. If you or your loved one isn't completely satisfied with your purchase, you can return it within 30 days for a full refund. Please ensure the item is in its original condition."
  },
  {
    question: "How do I clean my plushie?",
    answer: "Our premium plushies love a gentle touch. We recommend spot cleaning with a damp cloth and mild soap. Do not machine wash or tumble dry, as this may affect their cloud-like softness."
  },
  {
    question: "Are your products safe for children?",
    answer: "Absolutely! Safety is our top priority. All our products are rigorously tested and meet international safety standards. However, we recommend removing all tags before giving any toy to a child under 3 years old."
  }
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ProductNav />
      
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight text-stone-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Everything you need to know about Gugu Gaga World, our products, and how we bring joy to your doorstep.
          </p>
        </div>

        <div className="space-y-6">
          {FAQS.map((faq, index) => (
            <details 
              key={index} 
              className="group bg-white rounded-2xl p-6 shadow-sm border border-stone-100 cursor-pointer [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between font-serif text-xl font-medium text-stone-800 outline-none">
                {faq.question}
                <span className="ml-4 flex-shrink-0 transition duration-300 group-open:-rotate-180">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-stone-600 leading-relaxed pl-2 border-l-2 border-digital-lavender">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
        
        <div className="mt-16 text-center bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100">
          <h2 className="text-2xl font-serif font-medium text-stone-900 mb-4">Still have questions?</h2>
          <p className="text-stone-500 mb-8">We&apos;re always here to help you out.</p>
          <Link 
            href="/contact" 
            className="inline-block bg-stone-900 text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </main>

      <ProductFooter />
    </div>
  );
}
