'use client';

import Image from 'next/image';
import './StorySection.css';

export default function StorySection() {
  return (
    <section className="story-card-section" id="story">
      <div className="story-card">
        <div className="story-card__image">
          <img
            src="/story-photo.jpg"
            alt="Gugu Story Photography"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
          />
        </div>
        <div className="story-card__text">
          <h2 className="story-card__title">Gugu Story</h2>
          <p className="story-card__subtitle">
            The Journey of Gugu:<br />
            From Dreams to Your Home
          </p>
        </div>
      </div>
    </section>
  );
}
