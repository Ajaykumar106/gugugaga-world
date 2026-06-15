"use client";

import React, { useState } from 'react';
import { subscribeNewsletter } from '@/lib/shopify';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-section-gap px-margin-desktop max-md:px-margin-mobile">
      <div className="bg-[#E0F2FE] rounded-xl overflow-hidden relative p-16 text-center text-[#0C4A6E] max-md:p-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#bae6fd] via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-xl mx-auto">
          <div className="inline-block bg-[#0C4A6E] text-white px-6 py-2 rounded-full text-sm font-bold mb-6 tracking-wide">
            🎉 GET 10% OFF YOUR FIRST ORDER
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl font-bold mb-6">Join the Penguin Waddle.</h2>
          <p className="font-body-lg text-lg text-[#0C4A6E]/80 mb-10 font-medium">
            Subscribe for <strong>10% off</strong> your first order, early access to new drops, and exclusive collectibles.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              className="flex-1 bg-white/50 border border-[#0C4A6E]/20 rounded-full px-6 py-4 text-[#0C4A6E] placeholder:text-[#0C4A6E]/50 focus:ring-2 focus:ring-[#0C4A6E] focus:outline-none"
              placeholder="Your email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button 
              className="bg-[#0C4A6E] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#082f49] transition-colors whitespace-nowrap disabled:opacity-50" 
              type="submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Subscribing...' : 'Get 10% Off'}
            </button>
          </form>
          {status === 'success' && (
            <p className="mt-6 text-sm text-[#22c55e] font-bold">🎉 Check your email for your 10% discount code!</p>
          )}
          {status === 'error' && (
            <p className="mt-6 text-sm text-red-500 font-bold">Something went wrong. Please try again.</p>
          )}
          {status === 'idle' && (
            <p className="mt-6 text-sm text-[#0C4A6E]/60 font-medium">No spam. Unsubscribe anytime.</p>
          )}
        </div>
      </div>
    </section>
  );
}
