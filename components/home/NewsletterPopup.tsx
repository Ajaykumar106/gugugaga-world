"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { submitNewsletter } from '@/app/actions/newsletter';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the popup
    const hasSeenPopup = localStorage.getItem('gugugaga_newsletter_seen');
    // Don't show on collections page (that's where 51% bounce is happening)
    const isCollectionsPage = typeof window !== 'undefined' && window.location.pathname.startsWith('/collections');
    if (!hasSeenPopup && !isCollectionsPage) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 20000); // Increased to 20s — only show to engaged users

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('gugugaga_newsletter_seen', 'true');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('email', email);
      await submitNewsletter(formData);
      setIsSubmitted(true);
      setTimeout(() => {
        closePopup();
      }, 3000);
    } catch {
      setIsSubmitted(true);
      setTimeout(() => closePopup(), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-elegant-charcoal/40 backdrop-blur-sm"
        onClick={closePopup}
      ></div>
      
      <div className="relative bg-white rounded-[2rem] w-full max-w-[800px] overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 animate-fade-in-up">
        
        {/* Close Button */}
        <button 
          onClick={closePopup}
          className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-white/80 rounded-full hover:bg-white text-elegant-charcoal transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Left Side: Image */}
        <div className="w-full md:w-1/2 h-[250px] md:h-auto relative bg-[#FFFDF8]">
          <Image 
            src="/images/penguin_lifestyle_hero.png" 
            alt="Cute Penguin Lifestyle"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          {isSubmitted ? (
            <div className="text-center animate-fade-in py-8">
              <span className="material-symbols-outlined text-6xl text-[#00A896] mb-4">check_circle</span>
              <h2 className="font-display-lg text-3xl text-elegant-charcoal font-black uppercase mb-2">You're Subscribed!</h2>
              <p className="font-body-md text-elegant-charcoal/70">
                Welcome to the VIP club. Keep an eye on your inbox for our latest cute drops!
              </p>
            </div>
          ) : (
            <>
              <p className="text-xs font-bold tracking-widest text-[#00A896] uppercase mb-2">Join the VIP Club</p>
              <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal font-black uppercase mb-4 leading-tight">
                Unlock Secret Offers & Updates
              </h2>
              <p className="font-body-md text-elegant-charcoal/70 mb-8 leading-relaxed">
                Join the Gugu Gaga World family! Get early access to new drops, cute giveaways, and exclusive VIP events.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full border-2 border-outline-variant/30 rounded-xl px-5 py-3.5 text-sm font-body-md text-elegant-charcoal outline-none focus:border-[#00A896] transition-colors"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-elegant-charcoal text-white rounded-xl py-4 font-bold text-sm uppercase tracking-widest hover:bg-black transition-all active:scale-95 disabled:opacity-70"
                >
                  {isLoading ? 'SUBSCRIBING...' : 'JOIN NOW'}
                </button>
              </form>
              
              <button onClick={closePopup} className="mt-6 text-xs text-elegant-charcoal/50 hover:text-elegant-charcoal uppercase tracking-widest underline decoration-1 underline-offset-4 transition-colors text-center w-full">
                No thanks, maybe later
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
