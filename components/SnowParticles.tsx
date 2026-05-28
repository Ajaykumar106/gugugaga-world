'use client';

import { useRef, useEffect, useCallback } from 'react';
import './SnowParticles.css';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
  /** Phase offset for the sinusoidal wind drift */
  windPhase: number;
  /** Amplitude of horizontal oscillation (px) */
  windAmplitude: number;
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const PARTICLE_COUNT = 100;
const MIN_RADIUS = 1;
const MAX_RADIUS = 5;
const MIN_SPEED = 0.3;
const MAX_SPEED = 1.5;
const MIN_OPACITY = 0.3;
const MAX_OPACITY = 1.0;
const WIND_FREQ = 0.008; // Controls how "tight" the sine wave is

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Random float in [min, max) */
function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function createSnowflake(canvasW: number, canvasH: number, randomY = true): Snowflake {
  return {
    x: rand(0, canvasW),
    y: randomY ? rand(-canvasH * 0.1, canvasH) : rand(-canvasH * 0.1, 0),
    radius: rand(MIN_RADIUS, MAX_RADIUS),
    speed: rand(MIN_SPEED, MAX_SPEED),
    opacity: rand(MIN_OPACITY, MAX_OPACITY),
    windPhase: rand(0, Math.PI * 2),
    windAmplitude: rand(0.3, 1.2),
  };
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SnowParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Snowflake[]>([]);
  const prefersReducedMotion = useRef(false);

  /* ---- resize handler ---- */
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(dpr, dpr);
  }, []);

  /* ---- main effect ---- */
  useEffect(() => {
    /* Respect prefers-reduced-motion */
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion.current = motionQuery.matches;

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };
    motionQuery.addEventListener('change', onMotionChange);

    if (prefersReducedMotion.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    /* Size canvas to viewport */
    handleResize();
    window.addEventListener('resize', handleResize);

    /* Seed particles */
    const w = window.innerWidth;
    const h = window.innerHeight;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () =>
      createSnowflake(w, h, true),
    );

    /* Frame counter for wind oscillation */
    let frame = 0;

    /* ---- render loop ---- */
    const draw = () => {
      if (prefersReducedMotion.current) return;

      const cw = window.innerWidth;
      const ch = window.innerHeight;

      ctx.clearRect(0, 0, cw, ch);

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        /* Update position */
        p.y += p.speed;
        p.x += Math.sin(frame * WIND_FREQ + p.windPhase) * p.windAmplitude;

        /* Recycle when below viewport */
        if (p.y - p.radius > ch) {
          particles[i] = createSnowflake(cw, ch, false);
          continue;
        }

        /* Wrap horizontally */
        if (p.x > cw + p.radius) p.x = -p.radius;
        if (p.x < -p.radius) p.x = cw + p.radius;

        /* Draw */
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      }

      frame++;
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    /* ---- cleanup ---- */
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [handleResize]);

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />;
}
