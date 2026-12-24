"use client";

import React, { useState } from 'react';
import { submitNewsletter } from '@/app/actions/newsletter';

const COUPON_CODE = 'GUGU10';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard?.writeText(COUPON_CODE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setErrorMessage('');
    try {
      const formData = new FormData();
      formData.append('email', email.trim());
      const result = await submitNewsletter(formData);
      if (result.success) {
        setStatus('success');
        setEmail('');
        setToast(`Email sent! Use code ${COUPON_CODE} for 10% OFF.`);
        setTimeout(() => setToast(null), 5000);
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
      {toast && (
        <div
          role="status"
          className="fixed top-5 left-1/2 z-[150] bg-elegant-charcoal text-white px-5 py-3 rounded-full shadow-xl text-xs md:text-sm font-bold flex items-center gap-2 animate-toast-in whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[#4FD1C5] text-lg">check_circle</span>
          <span>{toast}</span>
        </div>
      )}

      <div className="bg-warm-cream rounded-3xl overflow-hidden relative p-16 text-center text-elegant-charcoal max-md:p-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-xl mx-auto">
          <div className="inline-block bg-digital-lavender text-white px-6 py-2 rounded-full text-xs md:text-sm font-bold mb-6 tracking-wide uppercase">
            Christmas Offer &bull; 10% Off First Order
          </div>
          <h2 className="font-display-lg text-4xl md:text-5xl font-bold mb-4 text-elegant-charcoal">
            Join the Penguin Waddle.
          </h2>
          <p className="font-body-lg text-base md:text-lg text-elegant-charcoal/80 mb-8 font-medium">
            Sign up with your email to unlock <strong>10% OFF</strong> your first order with code{' '}
            <strong>{COUPON_CODE}</strong> plus early access to new drops.
          </p>
          {status === 'success' ? (
            <div className="bg-white border border-[#00A896]/20 text-elegant-charcoal p-6 rounded-2xl shadow-sm animate-fade-in-up space-y-3">
              <div className="flex items-center justify-center gap-2 text-[#00A896] font-bold text-lg">
                <span className="material-symbols-outlined">mark_email_read</span>
                <span>You&apos;re subscribed!</span>
              </div>
              <p className="text-sm text-gray-600">
                Check your email inbox. Apply this coupon at checkout for 10% OFF:
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="mx-auto inline-flex items-center gap-4 border-2 border-dashed border-[#00A896] bg-[#00A896]/5 hover:bg-[#00A896]/10 rounded-xl px-6 py-2.5 transition-colors"
              >
                <span className="font-black tracking-[0.2em] text-xl text-[#00A896]">
                  {COUPON_CODE}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-elegant-charcoal">
                  {copied ? 'Copied!' : 'Copy'}
                </span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                className="flex-1 bg-white border border-outline-variant/50 rounded-full px-6 py-4 text-elegant-charcoal placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-elegant-charcoal focus:outline-none transition-shadow"
                placeholder="Your email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                className="bg-digital-lavender text-white px-9 py-4 rounded-full font-headline-md text-base md:text-lg hover:opacity-90 active:scale-95 transition-all whitespace-nowrap disabled:opacity-60 shadow-md flex items-center justify-center gap-2"
                type="submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  'Get 10% Off'
                )}
              </button>
            </form>
          )}
          {status === 'error' && (
            <p className="mt-5 text-sm text-red-500 font-bold">{errorMessage}</p>
          )}
          {status === 'idle' && (
            <p className="mt-5 text-xs text-on-surface-variant font-medium">
              No spam. Unsubscribe anytime.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
