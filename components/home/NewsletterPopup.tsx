"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { submitNewsletter } from '@/app/actions/newsletter';
import { CheckIcon, CloseIcon } from '@/components/Icons';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'first-time' | 'already'>('idle');
  const [unlockedCode, setUnlockedCode] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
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
      }, 22000);
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('gugugaga_newsletter_seen', 'true');
  };

  const handleCopy = () => {
    if (!unlockedCode) return;
    navigator.clipboard?.writeText(unlockedCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoading(true);
    setErrorMsg('');
    try {
      const formData = new FormData();
      formData.append('email', email.trim());
      formData.append('website', honeypot);
      const result = await submitNewsletter(formData);
      if (result.error) {
        setErrorMsg(result.error);
        return;
      }
      localStorage.setItem('gugugaga_newsletter_seen', 'true');
      if (result.firstTime && result.couponCode) {
        setUnlockedCode(result.couponCode);
        setSubmitState('first-time');
        setToast('Welcome! Your one-time 10% first-order code is ready.');
      } else {
        setUnlockedCode(null);
        setSubmitState('already');
        setFeedbackMsg(
          result.message ||
            'This email is already subscribed! Your one-time 10% welcome code was sent on your first signup.'
        );
        setToast('You are already subscribed!');
      }
      setTimeout(() => setToast(null), 5000);
    } catch {
      setErrorMsg('Could not complete signup right now. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {toast && (
        <div
          role="status"
          className="fixed top-5 left-1/2 z-[150] bg-elegant-charcoal text-white px-5 py-3 rounded-full shadow-xl text-xs md:text-sm font-bold flex items-center gap-2 animate-toast-in whitespace-nowrap"
        >
          <CheckIcon className="w-4 h-4 text-[#4FD1C5]" />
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
            <button
              onClick={closePopup}
              aria-label="Close offer popup"
              className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-white/85 rounded-full hover:bg-white text-elegant-charcoal transition-colors shadow-sm"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            <div className="w-full md:w-1/2 h-[220px] md:h-auto relative bg-[#FFFDF8]">
              <Image
                src="/images/penguin_gifts_hero.png"
                alt="Gugu Gaga Kawaii Gift Collection"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 p-7 md:p-11 flex flex-col justify-center">
              {submitState === 'first-time' && unlockedCode ? (
                <div className="text-center animate-fade-in py-4">
                  <div className="w-12 h-12 rounded-full bg-[#00A896]/15 text-[#00A896] flex items-center justify-center mx-auto mb-3">
                    <CheckIcon className="w-7 h-7" />
                  </div>
                  <h2 className="font-display-lg text-2xl md:text-3xl text-elegant-charcoal font-black uppercase mb-2">
                    Welcome Gift Unlocked!
                  </h2>
                  <p className="font-body-md text-sm text-elegant-charcoal/70 mb-5">
                    Copy your single-use 10% welcome code below (valid once on your first order with your subscribed email):
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full border-2 border-dashed border-[#00A896] bg-[#00A896]/5 hover:bg-[#00A896]/10 rounded-xl py-3 px-4 flex items-center justify-between transition-colors mb-5"
                  >
                    <span className="font-black tracking-[0.2em] text-lg text-[#00A896]">
                      {unlockedCode}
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
              ) : submitState === 'already' ? (
                <div className="text-center animate-fade-in py-4">
                  <h2 className="font-display-lg text-2xl text-elegant-charcoal font-black uppercase mb-3">
                    Already Subscribed!
                  </h2>
                  <p className="font-body-md text-sm text-elegant-charcoal/75 mb-6 leading-relaxed">
                    {feedbackMsg}
                  </p>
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
                    New Subscriber Exclusive &bull; Single Use
                  </p>
                  <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal font-black uppercase mb-3 leading-tight">
                    Get 10% Off Your First Order
                  </h2>
                  <p className="font-body-md text-sm text-elegant-charcoal/70 mb-6 leading-relaxed">
                    Join the official Gugu Gaga World newsletter to unlock your one-time 10% first-order discount code and early access to new plushie drops.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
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
                          <span>Unlocking...</span>
                        </>
                      ) : (
                        'Unlock 10% Off'
                      )}
                    </button>
                  </form>

                  {errorMsg && (
                    <p className="mt-3 text-xs font-bold text-red-600 text-center">{errorMsg}</p>
                  )}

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
