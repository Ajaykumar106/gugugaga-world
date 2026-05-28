'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSound } from '../SoundContext';
import './FAQSection.css';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Do you ship internationally?',
    answer: 'Yes! Gugugaga World ships to 120+ countries worldwide.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Most orders arrive within 7–15 business days depending on region.',
  },
  {
    question: 'Are the plushies safe for kids?',
    answer: 'Absolutely. All plush toys use soft premium materials and are child-safe.',
  },
  {
    question: 'Can I track my order?',
    answer: 'Yes. Tracking details are sent automatically after shipping.',
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'Accept Visa, Mastercard, PayPal, Apple Pay, Google Pay, and international cards.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'Yes. Damaged or incorrect items are eligible for replacement or refund.',
  },
  {
    question: 'Will more Gugugaga characters come?',
    answer: 'Yes. Future mascot characters, collectibles, hoodies, stickers, and digital items are planned.',
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { playHoverSound, playClickSound } = useSound();

  /* Toggle handler — only one item open at a time */
  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  /* ---- GSAP scroll-triggered entrance ---- */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      /* Heading */
      gsap.from('.faq .section-title, .faq .section-subtitle', {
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

      /* FAQ items stagger */
      const items = sectionRef.current?.querySelectorAll('.faq__item');
      if (items?.length) {
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector('.faq__list'),
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="faq" id="faq" aria-label="Frequently asked questions">
      <div className="faq__inner">
        {/* ── Header ── */}
        <h2 className="section-title">Got Questions?</h2>
        <p className="section-subtitle">
          Everything you need to know about Gugugaga World
        </p>

        {/* ── Accordion ── */}
        <div className="faq__list" role="list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <div
                key={item.question}
                className={`faq__item${isOpen ? ' faq__item--open' : ''}`}
                role="listitem"
              >
                <button
                  id={triggerId}
                  className="faq__question"
                  onClick={() => {
                    toggle(index);
                    playClickSound();
                  }}
                  onMouseEnter={playHoverSound}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>{item.question}</span>
                  <span className="faq__toggle-icon" aria-hidden="true" />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`faq__answer${isOpen ? ' faq__answer--open' : ''}`}
                >
                  <div className="faq__answer-inner">
                    <p className="faq__answer-text">{item.answer}</p>
                    {/* Mascot peek reaction */}
                    <div className={`faq__mascot-reaction ${isOpen ? 'faq__mascot-reaction--show' : ''}`}>
                      <Image
                        src={index % 2 === 0 ? '/mascot/peeking.png' : '/mascot/waving.png'}
                        alt="Mascot reaction"
                        width={60}
                        height={60}
                        className="faq__mascot-img"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
