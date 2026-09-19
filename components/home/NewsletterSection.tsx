"use client";

import React, { useState } from 'react';
import { submitNewsletter } from '@/app/actions/newsletter';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setErrorMessage('');
    try {
      const formData = new FormData();
      formData.append('email', email);
      const result = await submitNewsletter(formData);
      if (result.success) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <section className="py-section-gap px-margin-desktop max-md:px-margin-mobile">
      <div className="bg-warm-cream rounded-3xl overflow-hidden relative p-16 text-center text-elegant-charcoal max-md:p-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-xl mx-auto">
          <div className="inline-block bg-digital-lavender text-white px-6 py-2 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
            🎉 JOIN THE VIP CLUB
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl font-bold mb-6 text-elegant-charcoal">Join the Penguin Waddle.</h2>
          <p className="font-body-lg text-lg text-elegant-charcoal/80 mb-10 font-medium">
            Subscribe for exclusive VIP updates, early access to new drops, and secret plushie events.
          </p>
          {status === 'success' ? (
            <div className="bg-[#00A896]/10 text-[#00A896] p-6 rounded-2xl font-bold text-xl animate-fade-in">
              You're successfully subscribed!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                className="flex-1 bg-white border border-outline-variant/50 rounded-full px-6 py-4 text-elegant-charcoal placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-elegant-charcoal focus:outline-none"
                placeholder="Your email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button 
                className="bg-digital-lavender text-white px-10 py-4 rounded-full font-headline-md text-lg hover:opacity-90 transition-all whitespace-nowrap disabled:opacity-50 shadow-md" 
                type="submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Subscribing...' : 'Join Now'}
              </button>
            </form>
          )}
          {status === 'error' && (
            <p className="mt-6 text-sm text-red-500 font-bold">Something went wrong. Please try again.</p>
          )}
          {status === 'idle' && (
            <p className="mt-6 text-sm text-on-surface-variant font-medium">No spam. Unsubscribe anytime.</p>
          )}
        </div>
      </div>
    </section>
  );
}
