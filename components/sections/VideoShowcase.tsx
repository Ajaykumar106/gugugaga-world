'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './VideoShowcase.css';

export default function VideoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Intersection Observer for play/pause
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    const ctx = gsap.context(() => {
      // Scale in on scroll
      gsap.fromTo(
        '.video-showcase-wrapper',
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Quote fade in
      gsap.fromTo(
        quoteRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Slight scale on exit
      gsap.to('.video-showcase-wrapper', {
        scale: 1.03,
        filter: 'blur(2px)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '60% top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      observer.disconnect();
    };
  }, []);

  return (
    <section className="video-showcase" ref={sectionRef}>
      <div className="video-showcase-wrapper">
        <video
          ref={videoRef}
          className="video-showcase-video"
          muted
          loop
          playsInline
          preload="none"
        >
          <source
            src="https://res.cloudinary.com/dcmndk08d/video/upload/v1779997150/Chibi_girl_waves_in_snow_202605290039_jwmsrp.mp4"
            type="video/mp4"
          />
        </video>

        {/* Cinematic overlays */}
        <div className="video-showcase-overlay video-showcase-overlay--top" />
        <div className="video-showcase-overlay video-showcase-overlay--bottom" />
        <div className="video-showcase-overlay video-showcase-overlay--vignette" />

        {/* Quote content */}
        <div className="video-showcase-content" ref={quoteRef}>
          <blockquote className="video-showcase-quote">
            &ldquo;In the heart of winter, she found the warmth of a thousand stars.&rdquo;
          </blockquote>
          <cite className="video-showcase-cite">
            — The Gugugaga Chronicles
          </cite>
        </div>
      </div>
    </section>
  );
}
