'use client';

import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    const subject = encodeURIComponent(`Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:gugugagaworld@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <ProductNav />
      <div className="w-full bg-white min-h-screen">
        <main className="max-w-4xl mx-auto px-4 md:px-margin-desktop py-20 md:py-32">
          <h1 className="font-display-lg text-4xl md:text-6xl text-elegant-charcoal font-black uppercase tracking-wider text-center mb-4">Contact Us</h1>
          <p className="font-body-md text-elegant-charcoal/70 text-center mb-16 text-lg">We'd love to hear from you! Reach out to the Gugu Gaga team.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {/* Contact Info */}
            <div className="text-elegant-charcoal/80 leading-relaxed font-body-md">
              <h3 className="text-2xl font-bold text-elegant-charcoal mb-4">Get in Touch</h3>
              <p className="mb-8 text-base">Have a question about your order, our products, or just want to say hi? Fill out the form or use the contact details below.</p>
              
              <div className="mb-6">
                <strong className="text-elegant-charcoal text-lg font-bold block mb-1">Email:</strong>
                <a href="mailto:support@gugugagaworld.com" className="text-digital-lavender hover:underline">support@gugugagaworld.com</a>
              </div>
              
              <div className="mb-6">
                <strong className="text-elegant-charcoal text-lg font-bold block mb-1">Business Hours:</strong>
                Monday - Friday: 9am - 5pm EST<br />
                Weekend: Closed
              </div>
            </div>

            {/* Contact Form */}
            <div>
              {submitted ? (
                <div className="bg-[#F0FAFA] border-2 border-[#00A896] p-8 rounded-2xl text-center">
                  <h3 className="text-[#00A896] font-bold text-2xl mb-4 uppercase tracking-widest">Message Sent!</h3>
                  <p className="text-elegant-charcoal/70 mb-6">Thank you for reaching out. A member of our team will get back to you within 24-48 hours.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="border-2 border-elegant-charcoal text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-colors px-6 py-3 rounded-full font-bold uppercase tracking-wide text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 font-body-md">
                  <div>
                    <label htmlFor="name" className="block mb-2 font-bold text-elegant-charcoal text-sm">Name</label>
                    <input type="text" id="name" required className="w-full p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 text-elegant-charcoal focus:outline-none focus:border-digital-lavender focus:ring-1 focus:ring-digital-lavender transition-all" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block mb-2 font-bold text-elegant-charcoal text-sm">Email</label>
                    <input type="email" id="email" required className="w-full p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 text-elegant-charcoal focus:outline-none focus:border-digital-lavender focus:ring-1 focus:ring-digital-lavender transition-all" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block mb-2 font-bold text-elegant-charcoal text-sm">Message</label>
                    <textarea id="message" required rows={5} className="w-full p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 text-elegant-charcoal focus:outline-none focus:border-digital-lavender focus:ring-1 focus:ring-digital-lavender transition-all resize-y"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-elegant-charcoal text-white rounded-xl py-4 mt-2 font-bold uppercase tracking-wider hover:bg-black transition-colors">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </main>
      </div>
      <ProductFooter />
    </>
  );
}
