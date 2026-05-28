'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CinematicHero.css';

export default function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const preRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(preRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.5 })
        .fromTo(
          titleRef.current?.querySelectorAll('.hero-word') || [],
          { y: 70, opacity: 0, rotateX: 40 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.08 },
          '-=0.4'
        )
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.3')
        .fromTo(
          btnsRef.current?.children || [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
          '-=0.3'
        )
        .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.1');

      // Parallax on scroll
      gsap.to(videoRef.current, {
        scale: 1.15,
        filter: 'blur(4px)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -120,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleWords = ['Welcome', 'To', 'Gugugaga', 'World'];

  return (
    <section className="cinematic-hero" id="home" ref={sectionRef}>
      {/* Background Video */}
      <video
        ref={videoRef}
        className="cinematic-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source
          src="https://res.cloudinary.com/dcmndk08d/video/upload/v1779997527/Chibi_girl_waddling_through_glade_202605290039_fl9wwn.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlays */}
      <div className="cinematic-hero-overlay cinematic-hero-overlay--top" />
      <div className="cinematic-hero-overlay cinematic-hero-overlay--bottom" />
      <div className="cinematic-hero-overlay cinematic-hero-overlay--vignette" />

      {/* Content */}
      <div className="cinematic-hero-content" ref={contentRef}>
        <span className="cinematic-hero-pre" ref={preRef}>
          ✨ A Magical Arctic Universe
        </span>

        <h1 className="cinematic-hero-title" ref={titleRef}>
          {titleWords.map((word, i) => (
            <span className="hero-word" key={i}>
              {word}
              {i < titleWords.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>

        <p className="cinematic-hero-subtitle" ref={subRef}>
          Where every penguin has a story to tell
        </p>

        <div className="cinematic-hero-buttons" ref={btnsRef}>
          <a href="#story" className="btn-primary">
            Explore the Story ↓
          </a>
          <a href="#collection" className="btn-secondary">
            Shop Collection
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="cinematic-hero-scroll" ref={scrollRef}>
        <div className="scroll-line" />
        <span className="scroll-text">Scroll to explore</span>
      </div>
    </section>
  );
}
