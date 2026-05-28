'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StoryScroll.css';

const STORY_PANELS = [
  { id: 1, image: '/story/panel-1.png', title: 'A New World Awaits', text: 'In a land of endless snow and shimmering auroras, a tiny penguin takes her first steps into the unknown.' },
  { id: 2, image: '/story/panel-2.png', title: 'The Magic of Snow', text: 'She reaches out to catch the sparkling snowflakes, each one carrying a whisper of ancient arctic magic.' },
  { id: 3, image: '/story/panel-3.png', title: 'Eyes Full of Wonder', text: 'With wide, curious eyes, she sees a world full of possibilities and dreams yet to unfold.' },
  { id: 4, image: '/story/panel-4.png', title: 'Hello, Friend!', text: 'With a cheerful wave, she greets every soul she meets — spreading warmth in the coldest of places.' },
  { id: 5, image: '/story/panel-5.png', title: 'Joy in Every Leap', text: 'She jumps with pure joy, leaving trails of sparkles in the snow behind her.' },
  { id: 6, image: '/story/panel-6.png', title: 'gugugaa~', text: 'Her signature call echoes across the frozen valleys — a sound that makes everyone smile.' },
  { id: 7, image: '/story/panel-7.png', title: 'Under the Aurora', text: 'Beneath the dancing lights of the aurora, she finds her place in this vast, beautiful universe.' },
  { id: 8, image: '/story/panel-8.png', title: 'A World Revealed', text: 'The magical penguin world opens up — a place where friendship and adventure never end.' },
  { id: 9, image: '/story/panel-9.png', title: 'Peace in the Snow', text: 'And as the snow falls gently, she rests — knowing tomorrow brings another magical day.' },
];

export default function StoryScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animate section title
      gsap.fromTo(
        '.story-scroll-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.story-scroll-header',
            start: 'top 85%',
          },
        }
      );

      // Animate each card
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const isReverse = i % 2 === 1;
        const imageEl = card.querySelector('.story-card-visual');
        const textEl = card.querySelector('.story-card-text');
        const numberEl = card.querySelector('.story-card-number');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });

        // Number fades in
        if (numberEl) {
          tl.fromTo(numberEl, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 0.06, duration: 0.6 }, 0);
        }

        // Image slides in from its side
        if (imageEl) {
          tl.fromTo(
            imageEl,
            { x: isReverse ? 100 : -100, opacity: 0, scale: 0.92 },
            { x: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' },
            0.1
          );
        }

        // Text elements stagger in
        if (textEl) {
          tl.fromTo(
            textEl.children,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power2.out' },
            0.3
          );
        }

        // Parallax on image
        if (imageEl) {
          gsap.to(imageEl.querySelector('.story-card-img-wrapper'), {
            y: -30,
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="story-scroll" id="story" ref={sectionRef}>
      <div className="story-scroll-header">
        <h2 className="section-title">The Gugugaga Story</h2>
        <p className="section-subtitle">Scroll through a magical journey</p>
      </div>

      <div className="story-panels">
        {STORY_PANELS.map((panel, i) => (
          <div
            key={panel.id}
            className={`story-card ${i % 2 === 1 ? 'story-card--reverse' : ''}`}
            ref={(el) => { cardsRef.current[i] = el; }}
          >
            <span className="story-card-number">
              {String(panel.id).padStart(2, '0')}
            </span>

            <div className="story-card-visual">
              <div className="story-card-img-wrapper">
                <Image
                  src={panel.image}
                  alt={panel.title}
                  width={640}
                  height={427}
                  className={`story-card-img ${panel.id === 7 ? 'story-card-img--aurora' : ''} ${panel.id === 9 ? 'story-card-img--peaceful' : ''}`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {panel.id === 9 && <div className="story-card-vignette" />}
            </div>

            <div className="story-card-text">
              <div className="story-card-index">
                CHAPTER {String(panel.id).padStart(2, '0')}
              </div>
              <h3 className={`story-card-title ${panel.id === 6 ? 'story-card-title--neon' : ''}`}>
                {panel.title}
              </h3>
              <p className="story-card-desc">{panel.text}</p>
              <div className="story-card-line" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
