'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import './AuroraBackground.css';

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

/** How much the blobs shift per pixel of mouse movement (0 = none) */
const PARALLAX_FACTOR = 0.015;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function AuroraBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  /* ---- subtle mouse parallax ---- */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    setOffset({
      x: (e.clientX - cx) * PARALLAX_FACTOR,
      y: (e.clientY - cy) * PARALLAX_FACTOR,
    });
  }, []);

  useEffect(() => {
    /* Only attach if user hasn't opted out of motion */
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const parallaxStyle: React.CSSProperties = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
    transition: 'transform 0.3s ease-out',
  };

  return (
    <div className="aurora" ref={containerRef} aria-hidden="true">
      <div className="aurora__blob aurora__blob--1" style={parallaxStyle} />
      <div className="aurora__blob aurora__blob--2" style={parallaxStyle} />
      <div className="aurora__blob aurora__blob--3" style={parallaxStyle} />
      <div className="aurora__blob aurora__blob--4" style={parallaxStyle} />
    </div>
  );
}
