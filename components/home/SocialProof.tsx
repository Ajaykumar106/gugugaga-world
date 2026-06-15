"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function SocialProof() {
  return (
    <section className="py-24 bg-white/50 border-y border-elegant-charcoal/5">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12">
          <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-4">Follow Our Journey</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">Stay connected with us on social media for the latest drops and behind-the-scenes content.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['🧸', '🐧', '❄️', '✨'].map((emoji, i) => (
            <a 
              key={i} 
              href="https://instagram.com/gugugagaworld" 
              target="_blank" 
              rel="noopener noreferrer"
              className="aspect-square bg-surface-container-low rounded-xl overflow-hidden group relative flex items-center justify-center hover:bg-digital-lavender/20 transition-colors border border-outline-variant/20"
            >
              <span className="text-5xl group-hover:scale-110 transition-transform">{emoji}</span>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-end justify-center pb-4">
                <span className="text-xs font-bold text-elegant-charcoal/50 group-hover:text-elegant-charcoal/80 transition-colors">@gugugagaworld</span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a 
            href="https://instagram.com/gugugagaworld" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
          >
            Follow us on Instagram
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  );
}
