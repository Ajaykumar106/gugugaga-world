import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: "Create Account | Gugu Gaga World",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-warm-cream flex flex-col font-poppins text-elegant-charcoal">
      <ProductNav />
      <main className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl border border-outline-variant/20 animate-fade-in-up">
          <div className="text-center mb-8">
            <h1 className="font-display-lg text-3xl font-bold mb-2 text-elegant-charcoal">Join the Family!</h1>
            <p className="text-on-surface-variant text-sm font-medium">Create an account for faster checkout.</p>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <button className="w-full flex items-center justify-center gap-3 bg-[#5A31F4] text-white font-bold text-sm py-3.5 rounded-xl hover:bg-[#4a26cc] transition-all shadow-md">
              <span className="text-xl font-bold font-serif tracking-tighter">shop</span>
              Sign in with Shop
            </button>
            <button className="w-full flex items-center justify-center gap-3 bg-white border border-outline-variant/30 text-elegant-charcoal font-bold text-sm py-3.5 rounded-xl hover:bg-surface-container-low transition-all shadow-sm">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
              Sign in with Google
            </button>
          </div>

          <div className="relative flex items-center py-2 mb-6">
            <div className="flex-grow border-t border-outline-variant/20"></div>
            <span className="flex-shrink-0 mx-4 text-on-surface-variant text-xs font-bold uppercase tracking-widest">Or register with email</span>
            <div className="flex-grow border-t border-outline-variant/20"></div>
          </div>
          
          <form className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-bold text-elegant-charcoal uppercase tracking-wider mb-2">First Name</label>
              <input 
                type="text" 
                required 
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-digital-lavender transition-all"
                placeholder="Gugu"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-elegant-charcoal uppercase tracking-wider mb-2">Email</label>
              <input 
                type="email" 
                required 
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-digital-lavender transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-elegant-charcoal uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                required 
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-digital-lavender transition-all"
                placeholder="••••••••"
              />
            </div>
            
            <button type="submit" className="w-full bg-elegant-charcoal text-white font-bold text-sm uppercase tracking-widest py-4 rounded-xl mt-4 hover:bg-black transition-all active:scale-95">
              Create Account
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm font-medium text-on-surface-variant">
            Already have an account? <Link href="/account/login" className="text-digital-lavender font-bold hover:underline">Log in</Link>
          </div>
        </div>
      </main>
      <ProductFooter />
    </div>
  );
}
