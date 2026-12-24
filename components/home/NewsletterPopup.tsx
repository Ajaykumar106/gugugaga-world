"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { submitNewsletter } from '@/app/actions/newsletter';

const COUPON_CODE = 'GUGU10';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('gugugaga_newsletter_seen');
    const isCollectionsPage =
      typeof window !== 'undefined' && window.location.pathname.startsWith('/collections');
    if (!hasSeenPopup && !isCollectionsPage) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 20000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('gugugaga_newsletter_seen', 'true');
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(COUPON_CODE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('email', email.trim());
      await submitNewsletter(formData);
      setIsSubmitted(true);
      localStorage.setItem('gugugaga_newsletter_seen', 'true');
      setToast(`Signed up! Use code ${COUPON_CODE} for 10% OFF.`);
      setTimeout(() => setToast(null), 5000);
    } catch {
      setIsSubmitted(true);
      setToast(`Welcome! Use code ${COUPON_CODE} for 10% OFF.`);
      setTimeout(() => setToast(null), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Lightweight Floating Confirmation Notification */}
      {toast && (
        <div
          role="status"
          className="fixed top-5 left-1/2 z-[150] bg-elegant-charcoal text-white px-5 py-3 rounded-full shadow-xl text-xs md:text-sm font-bold flex items-center gap-2 animate-toast-in whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[#4FD1C5] text-lg">check_circle</span>
          <span>{toast}</span>
        </div>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div
            className="absolute inset-0 bg-elegant-charcoal/40 backdrop-blur-sm"
            onClick={closePopup}
          />

          <div className="relative bg-white rounded-[2rem] w-full max-w-[800px] overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 animate-fade-in-up">
            {/* Close Button */}
            <button
              onClick={closePopup}
              aria-label="Close offer popup"
              className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-white/85 rounded-full hover:bg-white text-elegant-charcoal transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {/* Left Side: Image */}
            <div className="w-full md:w-1/2 h-[220px] md:h-auto relative bg-[#FFFDF8]">
              <Image
                src="/images/penguin_gifts_hero.png"
                alt="Christmas Gift Penguin"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            {/* Right Side: Content */}
            <div className="w-full md:w-1/2 p-7 md:p-11 flex flex-col justify-center">
              {isSubmitted ? (
                <div className="text-center animate-fade-in py-4">
                  <span className="material-symbols-outlined text-5xl text-[#00A896] mb-3 block">
                    check_circle
                  </span>
                  <h2 className="font-display-lg text-2xl md:text-3xl text-elegant-charcoal font-black uppercase mb-2">
                    You&apos;re Subscribed!
                  </h2>
                  <p className="font-body-md text-sm text-elegant-charcoal/70 mb-5">
                    Your Christmas Offer is unlocked. Check your inbox and use this code at
                    checkout for 10% OFF your first order:
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full border-2 border-dashed border-[#00A896] bg-[#00A896]/5 hover:bg-[#00A896]/10 rounded-xl py-3 px-4 flex items-center justify-between transition-colors mb-5"
                  >
                    <span className="font-black tracking-[0.2em] text-lg text-[#00A896]">
                      {COUPON_CODE}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-elegant-charcoal">
                      {copied ? 'Copied!' : 'Copy'}
                    </span>
                  </button>
                  <button
                    onClick={closePopup}
                    className="w-full bg-elegant-charcoal text-white rounded-xl py-3.5 font-bold text-xs uppercase tracking-widest hover:bg-black transition-all"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-xs font-bold tracking-widest text-[#00A896] uppercase mb-2">
                    Christmas Offer &bull; First Order
                  </p>
                  <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal font-black uppercase mb-3 leading-tight">
                    Get 10% Off Your First Order
                  </h2>
                  <p className="font-body-md text-sm text-elegant-charcoal/70 mb-6 leading-relaxed">
                    Sign up now to receive your instant Christmas coupon code{' '}
                    <strong className="text-elegant-charcoal">{COUPON_CODE}</strong> and early
                    access to new drops.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full border-2 border-outline-variant/40 rounded-xl px-5 py-3.5 text-sm font-body-md text-elegant-charcoal outline-none focus:border-[#00A896] transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-elegant-charcoal text-white rounded-xl py-3.5 font-bold text-sm uppercase tracking-widest hover:bg-black transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        'Unlock 10% Off'
                      )}
                    </button>
                  </form>

                  <button
                    onClick={closePopup}
                    className="mt-5 text-xs text-elegant-charcoal/50 hover:text-elegant-charcoal uppercase tracking-widest underline decoration-1 underline-offset-4 transition-colors text-center w-full"
                  >
                    No thanks, maybe later
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
