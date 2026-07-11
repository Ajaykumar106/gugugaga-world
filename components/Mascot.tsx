'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useSound } from './SoundContext';
import './Mascot.css';

/* ——— Types ——— */
type MascotState =
  | 'idle'
  | 'walking'
  | 'waving'
  | 'jumping'
  | 'sleeping'
  | 'sliding'
  | 'peeking';

interface Position {
  x: number;
  y: number;
}

/* ——— Image map ——— */
const STATE_IMAGES: Record<MascotState, string> = {
  idle: '/mascot/hero.png',
  walking: '/mascot/hero.png',
  waving: '/mascot/waving.png',
  jumping: '/mascot/jumping.png',
  sleeping: '/mascot/sleeping.png',
  sliding: '/mascot/sliding.png',
  peeking: '/mascot/peeking.png',
};

/* ——— Cute phrases ——— */
const SPEECH_LINES = [
  'gugugaa~',
  'gugu! 🐧',
  'gagaaa ✨',
  'guu~ guu~',
  '🧊 wheee!',
];

/* ——— Helpers ——— */
function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getViewportWidth() {
  return typeof window !== 'undefined' ? window.innerWidth : 1024;
}

function clampX(x: number) {
  const pad = 120; // keep mascot mostly on-screen
  return Math.max(pad, Math.min(x, getViewportWidth() - pad));
}

/* ——— Component ——— */
export default function Mascot() {
  /* --- Core state --- */
  const [mascotState, setMascotState] = useState<MascotState>('idle');
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleExiting, setBubbleExiting] = useState(false);
  const [bubbleText, setBubbleText] = useState('gugugaa~');
  const [facingLeft, setFacingLeft] = useState(false);
  const [peekSide, setPeekSide] = useState<'left' | 'right'>('right');
  const [blinking, setBlinking] = useState(false);
  
  const { playMascotSound } = useSound();

  /* --- Refs --- */
  const containerRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const actionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stateLockedRef = useRef(false); // prevents overlapping actions
  const posRef = useRef<Position>({ x: 0, y: 0 }); // track current x for GSAP
  const mountedRef = useRef(true);

  /* ============================================
     Initial position (centred-ish)
     ============================================ */
  useEffect(() => {
    const timer = setTimeout(() => {
      const startX = clampX(getViewportWidth() * 0.3 + randomBetween(-80, 80));
      setPosition({ x: startX, y: 0 });
      posRef.current = { x: startX, y: 0 };
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  /* ============================================
     Speech bubble helper
     ============================================ */
  const showSpeechBubble = useCallback((text?: string) => {
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);

    const line = text ?? SPEECH_LINES[randomBetween(0, SPEECH_LINES.length - 1)];
    setBubbleText(line);
    setShowBubble(true);
    setBubbleExiting(false);

    bubbleTimerRef.current = setTimeout(() => {
      setBubbleExiting(true);
      bubbleTimerRef.current = setTimeout(() => {
        if (mountedRef.current) {
          setShowBubble(false);
          setBubbleExiting(false);
        }
      }, 500);
    }, 2000);
  }, []);

  /* ============================================
     State transition with lock
     ============================================ */
  const transitionTo = useCallback(
    (
      nextState: MascotState,
      durationMs: number,
      onComplete?: () => void
    ) => {
      if (stateLockedRef.current) return;
      stateLockedRef.current = true;
      setMascotState(nextState);

      setTimeout(() => {
        if (mountedRef.current) {
          stateLockedRef.current = false;
          setMascotState('idle');
          onComplete?.();
        }
      }, durationMs);
    },
    []
  );

  /* ============================================
     Walk to a random position using GSAP
     ============================================ */
  const doWalk = useCallback(() => {
    if (stateLockedRef.current) return;
    stateLockedRef.current = true;

    const targetX = clampX(randomBetween(100, getViewportWidth() - 100));
    const distance = Math.abs(targetX - posRef.current.x);
    const duration = Math.max(1.5, Math.min(distance / 180, 4)); // 1.5–4s

    setFacingLeft(targetX < posRef.current.x);
    setMascotState('walking');

    const proxy = { x: posRef.current.x };
    gsap.to(proxy, {
      x: targetX,
      duration,
      ease: 'power2.inOut',
      onUpdate() {
        if (mountedRef.current) {
          posRef.current.x = proxy.x;
          setPosition((p) => ({ ...p, x: proxy.x }));
        }
      },
      onComplete() {
        if (mountedRef.current) {
          stateLockedRef.current = false;
          setMascotState('idle');
        }
      },
    });
  }, []);

  /* ============================================
     Slide across screen
     ============================================ */
  const doSlide = useCallback(() => {
    if (stateLockedRef.current) return;
    stateLockedRef.current = true;

    const goRight = Math.random() > 0.5;
    const startX = goRight ? -100 : getViewportWidth() + 100;
    const endX = goRight ? getViewportWidth() + 100 : -100;

    setFacingLeft(!goRight);
    posRef.current.x = startX;
    setPosition((p) => ({ ...p, x: startX }));
    setMascotState('sliding');

    const proxy = { x: startX };
    gsap.to(proxy, {
      x: endX,
      duration: 2.2,
      ease: 'power1.inOut',
      onUpdate() {
        if (mountedRef.current) {
          posRef.current.x = proxy.x;
          setPosition((p) => ({ ...p, x: proxy.x }));
        }
      },
      onComplete() {
        if (mountedRef.current) {
          // Return to a normal position
          const safeX = clampX(getViewportWidth() * 0.5);
          posRef.current.x = safeX;
          setPosition((p) => ({ ...p, x: safeX }));
          stateLockedRef.current = false;
          setMascotState('idle');
        }
      },
    });
  }, []);

  /* ============================================
     Peek from edge
     ============================================ */
  const doPeek = useCallback(() => {
    if (stateLockedRef.current) return;
    stateLockedRef.current = true;

    const side = Math.random() > 0.5 ? 'right' : 'left';
    setPeekSide(side);
    setFacingLeft(side === 'right');

    const edgeX = side === 'left' ? 60 : getViewportWidth() - 60;
    posRef.current.x = edgeX;
    setPosition((p) => ({ ...p, x: edgeX }));
    setMascotState('peeking');

    setTimeout(() => {
      if (mountedRef.current) {
        stateLockedRef.current = false;
        setMascotState('idle');
      }
    }, 3000);
  }, []);

  /* ============================================
     Click → Jump + speech bubble
     ============================================ */
  const handleClick = useCallback(() => {
    if (mascotState === 'jumping') return; // prevent spam

    // If sleeping, wake up first
    if (mascotState === 'sleeping') {
      stateLockedRef.current = false;
    }

    setMascotState('jumping');
    stateLockedRef.current = true;
    showSpeechBubble();
    playMascotSound();

    setTimeout(() => {
      if (mountedRef.current) {
        stateLockedRef.current = false;
        setMascotState('idle');
      }
    }, 1500);
  }, [mascotState, showSpeechBubble]);

  /* ============================================
     Idle detection → sleeping after 30s
     ============================================ */
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

    // If sleeping, wake up
    if (mascotState === 'sleeping' && !stateLockedRef.current) {
      setMascotState('idle');
    }

    idleTimerRef.current = setTimeout(() => {
      if (mountedRef.current && !stateLockedRef.current) {
        setMascotState('sleeping');
      }
    }, 30_000);
  }, [mascotState]);

  useEffect(() => {
    const handleMouseMove = () => resetIdleTimer();
    const handleKeyDown = () => resetIdleTimer();

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    resetIdleTimer(); // initial start

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [resetIdleTimer]);

  /* ============================================
     Random autonomous actions every 8-15s
     ============================================ */
  useEffect(() => {
    const scheduleRandomAction = () => {
      const delay = randomBetween(8000, 15000);

      actionTimerRef.current = setTimeout(() => {
        if (!mountedRef.current) return;
        if (stateLockedRef.current || mascotState === 'sleeping') {
          // Retry later
          scheduleRandomAction();
          return;
        }

        const roll = Math.random();
        if (roll < 0.40) {
          doWalk();
        } else if (roll < 0.65) {
          transitionTo('waving', 2800);
        } else if (roll < 0.85) {
          doPeek();
        } else {
          doSlide();
        }

        scheduleRandomAction();
      }, delay);
    };

    scheduleRandomAction();
    return () => {
      if (actionTimerRef.current) clearTimeout(actionTimerRef.current);
    };
  }, [mascotState, doWalk, doSlide, doPeek, transitionTo]);

  /* ============================================
     Random blink while idle
     ============================================ */
  useEffect(() => {
    if (mascotState !== 'idle') return;

    const interval = setInterval(() => {
      if (!mountedRef.current) return;
      setBlinking(true);
      setTimeout(() => {
        if (mountedRef.current) setBlinking(false);
      }, 200);
    }, randomBetween(3000, 6000));

    return () => clearInterval(interval);
  }, [mascotState]);

  /* ============================================
     Scroll-based waving (past hero section)
     ============================================ */
  useEffect(() => {
    let hasWaved = false;

    const handleScroll = () => {
      if (hasWaved || stateLockedRef.current || mascotState === 'sleeping') return;

      // Trigger when user scrolls past ~600px (roughly past hero)
      if (window.scrollY > 600) {
        hasWaved = true;
        transitionTo('waving', 2800, () => {
          showSpeechBubble('gugu! 🐧');
        });

        // Reset so it can wave again on next session
        setTimeout(() => {
          hasWaved = false;
        }, 30_000);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mascotState, transitionTo, showSpeechBubble]);

  /* ============================================
     Cleanup on unmount
     ============================================ */
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  /* ============================================
     Build class list
     ============================================ */
  const classList = [
    'mascot',
    `mascot--${mascotState}`,
    facingLeft ? 'mascot--flip' : '',
    blinking ? 'mascot--blink' : '',
    mascotState === 'peeking' ? `mascot--peeking-${peekSide}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  /* ============================================
     Render
     ============================================ */
  return (
    <div
      ref={containerRef}
      className={classList}
      style={{ left: `${position.x}px` }}
      onClick={handleClick}
      role="button"
      aria-label="Gugu Gaga mascot penguin – click to interact!"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick();
      }}
    >
      <div className="mascot__inner">
        {/* Speech Bubble */}
        {showBubble && (
          <div
            className={`mascot__bubble ${
              bubbleExiting ? 'mascot__bubble--exiting' : ''
            }`}
          >
            <span className="mascot__bubble-text">{bubbleText}</span>
          </div>
        )}

        {/* Image */}
        <div className="mascot__image-wrapper">
          <Image
            src={STATE_IMAGES[mascotState]}
            alt={`Gugu Gaga penguin mascot – ${mascotState}`}
            width={200}
            height={200}
            priority
            draggable={false}
          />

          {/* Glow ring */}
          <div className="mascot__glow" />
        </div>

        {/* Sleeping Zzz */}
        {mascotState === 'sleeping' && (
          <>
            <span className="mascot__zzz">z</span>
            <span className="mascot__zzz">z</span>
            <span className="mascot__zzz">z</span>
          </>
        )}
      </div>
    </div>
  );
}
