'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import './SplineAssistant.css';

const PHRASES = [
  'gugugaa~ 🐧',
  'Hey there! ✨',
  'Want a plush? 🧸',
  'Free shipping! 🚀',
  '50% off today! 🎉',
  'gugu gugu~ 💕',
  'Click Shop Toys! 🛒',
  'You look awesome! 🌟',
];

export default function SplineAssistant() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleText, setBubbleText] = useState('gugugaa~ 🐧');
  const [isVisible, setIsVisible] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const bubbleTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const autoGreetRef = useRef<NodeJS.Timeout | null>(null);
  const phraseIndexRef = useRef(0);

  // Entrance animation delay
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-greet after loading
  useEffect(() => {
    if (!isVisible || !isLoaded) return;

    autoGreetRef.current = setTimeout(() => {
      showSpeechBubble('Hey! Welcome to Gugu Gaga World! 🐧✨');
    }, 4000);

    return () => {
      if (autoGreetRef.current) clearTimeout(autoGreetRef.current);
    };
  }, [isVisible, isLoaded]);

  // Periodic sales nudge
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      const salesPhrases = [
        '🔥 Limited stock left!',
        '💝 Free gift with orders $50+',
        '⚡ Flash sale ending soon!',
        '🌍 Ships to 120+ countries!',
        '⭐ 4.9 star rated worldwide',
      ];
      const phrase = salesPhrases[Math.floor(Math.random() * salesPhrases.length)];
      showSpeechBubble(phrase);
    }, 30000);

    return () => clearInterval(interval);
  }, [isVisible]);

  // Subtle cursor-follow effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const offsetX = ((e.clientX - centerX) / window.innerWidth) * 8;
      const offsetY = ((e.clientY - centerY) / window.innerHeight) * 8;

      setMouseOffset({ x: offsetX, y: offsetY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const showSpeechBubble = useCallback((text?: string) => {
    if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current);

    const displayText = text || PHRASES[phraseIndexRef.current % PHRASES.length];
    phraseIndexRef.current++;

    setBubbleText(displayText);
    setShowBubble(true);

    bubbleTimeoutRef.current = setTimeout(() => {
      setShowBubble(false);
    }, 3500);
  }, []);

  const handleClick = useCallback(() => {
    showSpeechBubble();
  }, [showSpeechBubble]);

  const handleIframeLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`spline-assistant ${isVisible ? 'spline-assistant--visible' : ''} ${isLoaded ? 'spline-assistant--loaded' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Gugu Gaga mascot assistant - click to interact"
    >
      {/* Glow Background */}
      <div className="spline-glow" />
      <div className="spline-glow spline-glow--secondary" />

      {/* Pulsing ring indicator */}
      <div className="spline-ring" />

      {/* Spline 3D Scene via iframe */}
      <div
        className="spline-canvas-wrapper"
        style={{
          transform: `translate(${mouseOffset.x}px, ${mouseOffset.y}px)`,
        }}
      >
        {/* Loader shown until iframe loads */}
        {!isLoaded && (
          <div className="spline-loader">
            <div className="spline-loader-spinner" />
            <span>Loading mascot...</span>
          </div>
        )}

        <iframe
          src="https://my.spline.design/genkubgreetingrobot-7LmoTGpp8nEr7SgurhOym3cq/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="spline-iframe"
          onLoad={handleIframeLoad}
          title="Gugu Gaga 3D Mascot"
          allow="autoplay"
          loading="lazy"
        />
      </div>

      {/* Click overlay for speech bubble (sits on top of iframe) */}
      <button
        className="spline-click-zone"
        onClick={handleClick}
        aria-label="Talk to Gugu Gaga"
      />

      {/* Speech Bubble */}
      <div className={`spline-bubble ${showBubble ? 'spline-bubble--show' : ''}`}>
        <div className="spline-bubble-content">
          <span>{bubbleText}</span>
        </div>
        <div className="spline-bubble-tail" />
      </div>

      {/* "Click me" label */}
      <div className="spline-label">
        <span className="spline-label-dot" />
        Click me!
      </div>
    </div>
  );
}
