'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SocialProofSection.css';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Stat {
  icon: string;
  value: number;
  suffix: string;
  prefix: string;
  label: string;
}

const STATS: Stat[] = [
  { icon: '❤️', value: 10, suffix: 'K+', prefix: '', label: 'Happy Fans Worldwide' },
  { icon: '🌍', value: 120, suffix: '+', prefix: '', label: 'Countries Shipped To' },
  { icon: '▶️', value: 1, suffix: 'M+', prefix: '', label: 'YouTube Views' },
  { icon: '⭐', value: 4.9, suffix: '★', prefix: '', label: 'Average Rating' },
];

interface Testimonial {
  quote: string;
  author: string;
  location: string;
  badge: string;
  avatar: string;
  stars: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'My daughter absolutely LOVES her Gugugaga plush! She takes it everywhere. The quality is incredible!',
    author: 'Sarah M.',
    location: 'USA',
    badge: '🇺🇸',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+M&background=0D8ABC&color=fff',
    stars: 5,
  },
  {
    quote: 'The hoodie is so soft and the design is beautiful. Gugugaga is our family\'s favorite character!',
    author: 'Yuki T.',
    location: 'Japan',
    badge: '🇯🇵',
    avatar: 'https://ui-avatars.com/api/?name=Yuki+T&background=FFB6C1&color=fff',
    stars: 5,
  },
  {
    quote: 'Ordered stickers and poster for my room. The art quality is museum-level. Already ordered more!',
    author: 'Lucas R.',
    location: 'Brazil',
    badge: '🇧🇷',
    avatar: 'https://ui-avatars.com/api/?name=Lucas+R&background=009c3b&color=fff',
    stars: 5,
  },
  {
    quote: 'Shipping was surprisingly fast to Jakarta! The plush buddy feels so premium.',
    author: 'Budi A.',
    location: 'Indonesia',
    badge: '🇮🇩',
    avatar: 'https://ui-avatars.com/api/?name=Budi+A&background=ff0000&color=fff',
    stars: 5,
  },
  {
    quote: 'Love the cinematic universe you built around this cute penguin. The merch is top tier!',
    author: 'Aarav P.',
    location: 'India',
    badge: '🇮🇳',
    avatar: 'https://ui-avatars.com/api/?name=Aarav+P&background=ff9933&color=fff',
    stars: 5,
  },
  {
    quote: 'Harika bir ürün! The colors of the aurora poster are breathtaking.',
    author: 'Ayşe K.',
    location: 'Türkiye',
    badge: '🇹🇷',
    avatar: 'https://ui-avatars.com/api/?name=Ayse+K&background=e30a17&color=fff',
    stars: 5,
  },
  {
    quote: '¡Me encanta! The quality of the figures is amazing. Totally worth it.',
    author: 'Carlos M.',
    location: 'Mexico',
    badge: '🇲🇽',
    avatar: 'https://ui-avatars.com/api/?name=Carlos+M&background=006341&color=fff',
    stars: 5,
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SocialProofSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      /* ---- Heading fade-in ---- */
      gsap.from('.social-proof .section-title, .social-proof .section-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      /* ---- Stat cards stagger fade-in ---- */
      const statCards = statsRef.current?.querySelectorAll('.social-proof__stat-card');
      if (statCards?.length) {
        gsap.from(statCards, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      }

      /* ---- Count-up animation for numbers ---- */
      STATS.forEach((stat, i) => {
        const el = numberRefs.current[i];
        if (!el) return;

        const target = { val: 0 };
        const isDecimal = stat.value % 1 !== 0;

        gsap.to(target, {
          val: stat.value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          onUpdate() {
            el.textContent =
              stat.prefix +
              (isDecimal ? target.val.toFixed(1) : Math.round(target.val).toString()) +
              stat.suffix;
          },
        });
      });

      /* ---- Marquee fade-in ---- */
      const marquee = testimonialsRef.current?.querySelector('.social-proof__marquee');
      if (marquee) {
        gsap.from(marquee, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="social-proof" id="reviews" aria-label="Social proof">
      <div className="social-proof__inner">
        {/* ── Header ── */}
        <h2 className="section-title">Loved Worldwide</h2>
        <p className="section-subtitle">
          Join thousands of Gugugaga fans around the globe
        </p>

        {/* ── Stats Grid ── */}
        <div ref={statsRef} className="social-proof__stats">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="social-proof__stat-card">
              <span className="social-proof__stat-icon" aria-hidden="true">
                {stat.icon}
              </span>
              <span
                ref={(el) => {
                  numberRefs.current[i] = el;
                }}
                className="social-proof__stat-number"
              >
                {stat.prefix}0{stat.suffix}
              </span>
              <span className="social-proof__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* ── Mascot Peek ── */}
        <div className="social-proof__mascot-wrapper">
          <Image
            src="/mascot/peeking.png"
            alt="Gugugaga mascot peeking"
            width={120}
            height={120}
            className="social-proof__mascot-peek"
            priority={false}
          />
        </div>

        {/* ── Testimonials Marquee ── */}
        <div ref={testimonialsRef} className="social-proof__testimonials-wrapper">
          <div className="social-proof__world-map" aria-hidden="true">
            {/* World map background pattern (CSS driven or SVG) */}
          </div>
          
          <div className="social-proof__marquee">
            <div className="social-proof__marquee-content">
              {TESTIMONIALS.map((t, idx) => (
                <div key={`t1-${idx}`} className="social-proof__testimonial-card">
                  <div className="social-proof__testimonial-header">
                    <img src={t.avatar} alt={t.author} className="social-proof__testimonial-avatar" />
                    <div>
                      <div className="social-proof__testimonial-stars" aria-label={`${t.stars} out of 5 stars`}>
                        {'⭐'.repeat(t.stars)}
                      </div>
                      <div className="social-proof__testimonial-author-row">
                        <span className="social-proof__testimonial-author">{t.author}</span>
                        <span className="social-proof__testimonial-badge" title={t.location}>{t.badge}</span>
                      </div>
                    </div>
                  </div>
                  <p className="social-proof__testimonial-quote">{t.quote}</p>
                </div>
              ))}
            </div>
            
            {/* Duplicate for seamless infinite scroll */}
            <div className="social-proof__marquee-content" aria-hidden="true">
              {TESTIMONIALS.map((t, idx) => (
                <div key={`t2-${idx}`} className="social-proof__testimonial-card">
                  <div className="social-proof__testimonial-header">
                    <img src={t.avatar} alt={t.author} className="social-proof__testimonial-avatar" />
                    <div>
                      <div className="social-proof__testimonial-stars">
                        {'⭐'.repeat(t.stars)}
                      </div>
                      <div className="social-proof__testimonial-author-row">
                        <span className="social-proof__testimonial-author">{t.author}</span>
                        <span className="social-proof__testimonial-badge" title={t.location}>{t.badge}</span>
                      </div>
                    </div>
                  </div>
                  <p className="social-proof__testimonial-quote">{t.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
