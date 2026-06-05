'use client';

import Image from 'next/image';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-banner" id="hero">
      <div className="hero-banner__content">
        <h1 className="hero-banner__title">
          DISCOVER YOUR<br />ADORABLE COMPANION
        </h1>
        <button
          className="hero-banner__cta"
          onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
        >
          SHOP GUGU&apos;S LATEST ADVENTURES
        </button>
        <p className="hero-banner__sub">Explore New Poses &amp; Collectibles</p>
      </div>
      <div className="hero-banner__image">
        <img
          src="/hero-plush.jpg"
          alt="Gugu Gaga Plush Toy"
          style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px' }}
        />
      </div>
    </section>
  );
}
