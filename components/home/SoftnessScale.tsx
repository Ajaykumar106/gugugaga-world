"use client";

import React, { useState } from 'react';

export default function SoftnessScale() {
  const [activeLevel, setActiveLevel] = useState(3); // 0-indexed, so 3 = 4th node

  return (
    <section className="bg-surface py-section-gap">
      <div className="px-margin-desktop max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center max-md:px-margin-mobile">
        <div>
          <span className="text-soft-sage font-label-lg uppercase tracking-widest mb-4 block">The Sensory Experience</span>
          <h2 className="font-display-lg text-display-lg text-elegant-charcoal mb-8 max-md:text-display-lg-mobile">Measure the Comfort.</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
            We believe softness is a science. Every Gugugaga creation is rated on our custom scale, ensuring you find the exact level of &quot;squish&quot; your sanctuary needs.
          </p>
          <div className="space-y-10">
            <div className="flex items-center gap-6">
              <span className="font-display-lg text-headline-lg text-primary">0{activeLevel + 1}</span>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-label-lg text-label-lg">Squishiness Rating</h4>
                  <span className="text-primary font-bold">The Cloud Level</span>
                </div>
                <div className="flex gap-2 h-4 items-center">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`w-12 h-4 rounded-full transition-all duration-400 cursor-pointer ${
                        i <= activeLevel
                          ? 'bg-digital-lavender scale-110'
                          : 'bg-surface-container-high'
                      }`}
                      onMouseEnter={() => setActiveLevel(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="glass-card p-6 rounded-lg border border-primary/10">
              <p className="font-body-md text-on-surface italic">
                &quot;It feels like hugging a very sophisticated cloud. The texture is unparalleled.&quot;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-digital-lavender"></div>
                <span className="font-label-sm text-label-sm">— Elena G., Collector</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-digital-lavender/30 rounded-full blur-3xl -z-10"></div>
          <div className="aspect-square bg-warm-cream rounded-[4rem] p-12 flex items-center justify-center relative overflow-hidden squish-effect">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Tactile Softness"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc_xhxvn9YXkD8i1r-zf-EtZh_rxV6lLFTxRULomuS90X94GDSDgr2-u5YpX7jDnYaXBGM4EH2DUqsKKGSXnap_KSN4bROYDC57m0h9MwGgiaNtaRaipheUOcV59rBuIfy84FfqY6DhAskH7OS_bCeK3n4fBOjW1x42AGPaYw78S30Y7Ff3r19GQgIZ1TsjiYX4pm6uCNAkm8-0GbFSl8ZrW7eU3P8GgYwfQdGPvQSZDJVN4xBCIGRtXUUtoCyEoDjGCR2YsIXqzk"
            />
            <div className="absolute bottom-10 left-10 right-10 glass-card p-6 rounded-xl flex items-center justify-between">
              <div>
                <h4 className="font-label-lg text-label-lg">Fabric: Mochi-Silk</h4>
                <p className="text-label-sm text-on-surface-variant">Hypoallergenic &amp; Ultra-Soft</p>
              </div>
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
