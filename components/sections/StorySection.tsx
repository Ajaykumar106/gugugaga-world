'use client';

import { useState } from 'react';
import Image from 'next/image';
import './StorySection.css';

const STORY_CHAPTERS = [
  {
    title: 'Chapter 1: The Dreamer',
    content: "Gugu's adventures began in a soft, dreamy world. Bring Gugu's exploring heart to your life. He loves finding the perfect headphones and listening to the sounds of the aurora.",
    image: '/mascot-placeholder.svg',
    caption: 'Finding the perfect headphones!',
  },
  {
    title: 'Chapter 2: Making a Splash',
    content: "Exploring sunny beaches and learning to swim! Gugu finds joy in the simple things, like a perfect summer day and a trusty floatie.",
    image: '/mascot-placeholder.svg',
    caption: 'His first butterfly encounter!',
  },
  {
    title: 'Chapter 3: Sweet Dreams',
    content: "After a long day of adventuring, Gugu loves to wrap up in a warm blanket. A true companion for your cozy nights.",
    image: '/mascot-placeholder.svg',
    caption: 'Cozy bedtime stories.',
  }
];

export default function StorySection() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < STORY_CHAPTERS.length - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <section className="story-section" id="story">
      <div className="story-container">
        <h2 className="section-title">The Journey of Gugu</h2>
        <p className="section-subtitle">From Dreams to Your Home</p>

        <div className="storybook-wrapper">
          {/* Navigation Arrows */}
          <button 
            className="book-nav prev" 
            onClick={prevPage} 
            disabled={currentPage === 0}
            aria-label="Previous page"
          >
            ←
          </button>
          
          <div className="storybook">
            {STORY_CHAPTERS.map((chapter, index) => {
              // Determine if page is before, current, or after
              let pageClass = 'page';
              if (index < currentPage) pageClass += ' page-flipped-left';
              else if (index === currentPage) pageClass += ' page-current';
              else pageClass += ' page-flipped-right';

              return (
                <div key={index} className={pageClass} style={{ zIndex: STORY_CHAPTERS.length - index }}>
                  <div className="page-front">
                    {/* Left side of the page (Image) */}
                    <div className="page-half page-left">
                      <div className="page-texture" />
                      <div className="story-image-container">
                        <Image
                          src={chapter.image}
                          alt={chapter.title}
                          fill
                          className="story-img"
                        />
                      </div>
                      <span className="story-caption">{chapter.caption}</span>
                    </div>

                    {/* Right side of the page (Text) */}
                    <div className="page-half page-right">
                      <div className="page-texture" />
                      <div className="page-content">
                        <h3 className="chapter-title">{chapter.title}</h3>
                        <p className="chapter-text">{chapter.content}</p>
                      </div>
                      {/* Swipe indicator for mobile */}
                      <div className="page-corner-hint" onClick={nextPage}>
                        Turn Page ⤵
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button 
            className="book-nav next" 
            onClick={nextPage} 
            disabled={currentPage === STORY_CHAPTERS.length - 1}
            aria-label="Next page"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
