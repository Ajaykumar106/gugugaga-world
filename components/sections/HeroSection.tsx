'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './HeroSection.css';

const TRUST_BADGES = [
  { icon: '🌍', title: 'Free Worldwide Shipping' },
  { icon: '🔒', title: 'Secure Checkout' },
  { icon: '📦', title: 'Easy Returns' },
  { icon: '💬', title: '24/7 Support' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Fade up content
      if (contentRef.current) {
        tl.fromTo(
          contentRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
          '+=0.2'
        );
      }

      // Fade up trust badges
      if (trustRef.current) {
        tl.fromTo(
          trustRef.current.children,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.4'
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero" aria-label="Hero">
      {/* ── Cinematic Video Background ──────────────────────── */}
      <div className="hero-video-wrapper">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/mascot-placeholder.svg" // Fallback poster
        >
          {/* Using a placeholder nature/snow video since no asset was provided */}
          <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay" />
      </div>

      {/* ── Subtle Snow ─────────────────────────────────────── */}
      {/* Note: Heavy snow handled globally in SnowParticles.tsx, this is just for hero depth if needed */}

      {/* ── Main Content ────────────────────────────────────── */}
      <div className="hero-content" ref={contentRef}>
        <h1 className="hero-title">
          Welcome to <br />
          <span className="text-highlight">Gugugaga World</span>
        </h1>
        
        <p className="hero-subtitle">
          A magical universe of stories, adventures, and cuddly companions.
        </p>

        <div className="hero-buttons">
          <button 
            className="btn-primary" 
            onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Shop Collection
          </button>
          <button 
            className="btn-secondary" 
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Story
          </button>
        </div>
      </div>

      {/* ── Trust Bar (Mobile optimized) ────────────────────── */}
      <div className="hero-trust-bar" ref={trustRef}>
        {TRUST_BADGES.map((badge, idx) => (
          <div key={idx} className="trust-badge">
            <span className="trust-icon">{badge.icon}</span>
            <span className="trust-text">{badge.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
