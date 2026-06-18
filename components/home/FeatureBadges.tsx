"use client";

import React from 'react';

const FEATURES = [
  {
    icon: "✨",
    title: "CRAFTED FOR",
    subtitle: "DURABILITY",
  },
  {
    icon: "💎",
    title: "AFFORDABLE",
    subtitle: "PREMIUM QUALITY",
  },
  {
    icon: "☁️",
    title: "DESIGNED FOR",
    subtitle: "EVERYDAY COMFORT",
  },
  {
    icon: "🎁",
    title: "THOUGHTFUL",
    subtitle: "GIFTING MADE EASY",
  },
];

export default function FeatureBadges() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="bg-warm-cream rounded-3xl py-10 md:py-14 px-6 md:px-12 relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 relative z-10">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center gap-3">
                <span className="text-4xl md:text-5xl">{feature.icon}</span>
                <div>
                  <p className="font-headline-md text-sm md:text-base text-digital-lavender uppercase tracking-wider font-bold">{feature.title}</p>
                  <p className="font-headline-md text-sm md:text-base text-digital-lavender uppercase tracking-wider font-bold">{feature.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
