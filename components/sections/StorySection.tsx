'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StorySection.css';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  Story paragraphs                                                   */
/* ------------------------------------------------------------------ */

const STORY_PARAGRAPHS = [
  'In a magical arctic world far beyond the northern lights, there lives a little penguin with the biggest heart and the most chaotic cute energy you\u2019ve ever seen.',
  'Gugugaga was born from pure joy \u2014 a companion who brings warmth to cold days, laughter to quiet moments, and imagination to everyone who believes in a little bit of magic.',
  'From the sparkling ice caves of the aurora realm, Gugugaga set out on a mission: to become the world\u2019s most lovable friend. One gugugaa~ at a time.',
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageColRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Title reveal ───────────────────────────────────────── */
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      /* ── Left column slide-in ───────────────────────────────── */
      gsap.from(imageColRef.current, {
        opacity: 0,
        x: -80,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      /* ── Right column slide-in ──────────────────────────────── */
      gsap.from(textColRef.current, {
        opacity: 0,
        x: 80,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      /* ── Paragraph stagger fadeInUp ─────────────────────────── */
      const paragraphs = paragraphRefs.current.filter(Boolean);
      if (paragraphs.length) {
        gsap.from(paragraphs, {
          opacity: 0,
          y: 30,
          duration: 0.7,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textColRef.current,
            start: 'top 80%',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="story-section" id="story">
      {/* ── Decorative floating elements ───────────────────────── */}
      <span className="story-crystal story-crystal--1" aria-hidden="true" />
      <span className="story-crystal story-crystal--2" aria-hidden="true" />
      <span className="story-crystal story-crystal--3" aria-hidden="true" />

      <span className="story-sparkle story-sparkle--1" aria-hidden="true" />
      <span className="story-sparkle story-sparkle--2" aria-hidden="true" />
      <span className="story-sparkle story-sparkle--3" aria-hidden="true" />
      <span className="story-sparkle story-sparkle--4" aria-hidden="true" />

      <span className="story-snowflake story-snowflake--1" aria-hidden="true" />
      <span className="story-snowflake story-snowflake--2" aria-hidden="true" />
      <span className="story-snowflake story-snowflake--3" aria-hidden="true" />

      <div className="story-container">
        {/* ── Section heading ──────────────────────────────────── */}
        <h2 ref={titleRef} className="story-title">
          The Gugugaga Story
        </h2>

        {/* ── Two-column grid ─────────────────────────────────── */}
        <div className="story-grid">
          {/* Left — Mascot */}
          <div ref={imageColRef} className="story-image-col">
            <div className="story-mascot-wrapper">
              <div className="story-mascot-glow" />
              <Image
                className="story-mascot-img"
                src="/mascot/waving.png"
                alt="Gugugaga the penguin waving enthusiastically"
                width={300}
                height={300}
                priority={false}
              />
            </div>
          </div>

          {/* Right — Story text */}
          <div ref={textColRef} className="story-text-col">
            <div className="story-glass-accent" />
            {STORY_PARAGRAPHS.map((text, i) => (
              <p
                key={i}
                ref={(el) => {
                  paragraphRefs.current[i] = el;
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
