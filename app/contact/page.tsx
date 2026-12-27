'use client';

import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
export default function ContactPage() {

  return (
    <>
      <ProductNav />
      <div className="w-full bg-white min-h-screen">
        <main className="max-w-4xl mx-auto px-4 md:px-margin-desktop py-20 md:py-32">
          <h1 className="font-display-lg text-4xl md:text-6xl text-elegant-charcoal font-black uppercase tracking-wider text-center mb-4">Contact Us</h1>
          <p className="font-body-md text-elegant-charcoal/70 text-center mb-16 text-lg">We&apos;d love to hear from you! Reach out to the Gugu Gaga team.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {/* Contact Info */}
            <div className="text-elegant-charcoal/80 leading-relaxed font-body-md">
              <h3 className="text-2xl font-bold text-elegant-charcoal mb-4">Get in Touch</h3>
              <p className="mb-8 text-base">Have a question about your order, our products, or just want to say hi? Fill out the form or use the contact details below.</p>
              
              <div className="mb-6">
                <strong className="text-elegant-charcoal text-lg font-bold block mb-1">Email:</strong>
                <a href="mailto:gugugagaworld.support@gmail.com" className="text-digital-lavender hover:underline">gugugagaworld.support@gmail.com</a>
              </div>
              
              <div className="mb-6">
                <strong className="text-elegant-charcoal text-lg font-bold block mb-1">Business Hours:</strong>
                Monday - Friday: 9am - 5pm EST<br />
                Weekend: Closed
              </div>
            </div>

            {/* Contact Form */}
            {/* Contact Form Removed - Replaced with Contact Info */}
            <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/30 text-elegant-charcoal/80">
              <h3 className="text-xl font-bold text-elegant-charcoal mb-4">Fastest way to reach us</h3>
              <p className="mb-6">For order inquiries, please include your order number in the subject line.</p>
              <a 
                href="mailto:gugugagaworld.support@gmail.com" 
                className="inline-block bg-elegant-charcoal text-white rounded-xl py-4 px-8 font-bold uppercase tracking-wider hover:bg-black transition-colors"
              >
                Email Support
              </a>
            </div>
          </div>
        </main>
      </div>
      <ProductFooter />
    </>
  );
}
