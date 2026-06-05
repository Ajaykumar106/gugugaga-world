'use client';

import Image from 'next/image';
import './StorySection.css';

export default function StorySection() {
  return (
    <section className="story-card-section" id="story">
      <div className="story-card">
        <div className="story-card__image">
          <Image
            src="/mascot-placeholder.svg"
            alt="Gugu Story"
            width={300}
            height={200}
            style={{ objectFit: 'contain' }}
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
