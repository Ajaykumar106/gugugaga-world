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
    question: 'How long does shipping take?',
    answer: 'Orders are processed within 1-3 business days. Delivery typically takes 7-15 business days depending on your location.',
  },
  {
    question: 'Do you ship worldwide?',
    answer: 'Yes! We ship our magical companions globally to over 120 countries.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-Day Happiness Guarantee. If you are not completely satisfied, you can return your unused item within 30 days for a full refund.',
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach us through our Contact Us page or email us directly at support@gugugagaworld.com. We respond within 24-48 hours.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, you will receive an email with a tracking link that updates in real-time as your package travels to you.',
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
      gsap.fromTo('.faq .section-title, .faq .section-subtitle', 
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      /* FAQ items stagger */
      const items = sectionRef.current?.querySelectorAll('.faq__item');
      if (items?.length) {
        gsap.fromTo(items, 
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current?.querySelector('.faq__list'),
              start: 'top 85%',
            },
          }
        );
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
