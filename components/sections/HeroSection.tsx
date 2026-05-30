'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import './HeroSection.css';

/* ── Title words for staggered animation ──────────────────── */
const TITLE_WORDS = ['Welcome', 'To', 'Gugugaga', 'World'];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Mascot — fade in + float down from above
      tl.fromTo(
        mascotRef.current,
        { y: -80, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1 }
      );

      // 2. Title words — stagger in from below
      const words = titleRef.current?.querySelectorAll('.hero-title-word');
      if (words?.length) {
        tl.fromTo(
          words,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.03 },
          '-=0.4' // overlap with mascot animation
        );
      }

      // 3. Subtitle — fade in
      tl.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.2'
      );

      // 4. Buttons — slide up with stagger
      const buttons = buttonsRef.current?.querySelectorAll('button');
      if (buttons?.length) {
        tl.fromTo(
          buttons,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.15 },
          '-=0.2'
        );
      }

      // 5. Scroll indicator — fade in last
      tl.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.1'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="hero" aria-label="Hero">
      {/* ── Background Crystal Shards ───────────────────────── */}
      <div className="hero-crystals" aria-hidden="true">
        <svg className="crystal-shard shard-1" viewBox="0 0 100 200" fill="currentColor">
          <polygon points="50,0 100,80 50,200 0,80" fill="url(#crystal-grad-1)" />
          <polygon points="50,0 100,80 50,200" fill="rgba(255,255,255,0.2)" />
          <defs>
            <linearGradient id="crystal-grad-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--ice-blue)" />
              <stop offset="100%" stopColor="var(--royal-blue)" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="crystal-shard shard-2" viewBox="0 0 80 160" fill="currentColor">
          <polygon points="40,0 80,60 40,160 0,60" fill="url(#crystal-grad-2)" />
          <polygon points="40,0 80,60 40,160" fill="rgba(255,255,255,0.3)" />
          <defs>
            <linearGradient id="crystal-grad-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--aurora-glow)" />
              <stop offset="100%" stopColor="var(--dark-navy-light)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── Mascot ──────────────────────────────────────────── */}
      <div ref={mascotRef} className="hero-mascot-wrapper">
        <Image
          src="/mascot/hero.png"
          alt="Gugugaga the penguin waving hello"
          fill
          sizes="(max-width: 480px) 50vw, (max-width: 768px) 45vw, 350px"
          priority
          className="hero-mascot"
          style={{ objectFit: 'contain' }}
        />
      </div>

      {/* ── Title ───────────────────────────────────────────── */}
      <h1
        ref={titleRef}
        className="hero-title"
        data-text={TITLE_WORDS.join(' ')}
      >
        {TITLE_WORDS.map((word, i) => (
          <span key={i} className="hero-title-word">
            {word}
            {i < TITLE_WORDS.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </h1>

      {/* ── Subtitle ────────────────────────────────────────── */}
      <p ref={subtitleRef} className="hero-subtitle">
        Cute companions from a magical arctic universe.
      </p>

      {/* ── CTA Buttons ─────────────────────────────────────── */}
      <div ref={buttonsRef} className="hero-buttons">
        <button 
          className="hero-btn-primary" 
          type="button"
          onClick={() => {
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Shop Collection
        </button>
        <button 
          className="hero-btn-secondary" 
          type="button"
          onClick={() => {
            document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Meet Gugugaga
        </button>
      </div>

      {/* ── Scroll Indicator ────────────────────────────────── */}
      <div
        ref={scrollRef}
        className="hero-scroll-indicator"
        onClick={handleScrollDown}
        role="button"
        tabIndex={0}
        aria-label="Scroll down"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleScrollDown();
          }
        }}
      >
        <span className="hero-scroll-text">Scroll</span>
        <div className="hero-scroll-chevron">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </section>
  );
}
